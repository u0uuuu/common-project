package com.g00d.api.sysbase.modules.permission.field.annotation;

import org.springframework.beans.factory.annotation.AnnotatedBeanDefinition;
import org.springframework.beans.factory.config.BeanDefinition;
import org.springframework.context.annotation.ClassPathScanningCandidateComponentProvider;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Component;
import org.springframework.util.ClassUtils;
import org.springframework.util.StringUtils;
import java.lang.reflect.Field;
import java.lang.reflect.Modifier;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 字段权限扫描器。
 * moduleMap：模块名称 -> 模块描述。
 * fieldMap：模块名称 ->（字段名 -> 字段名称）。
 * 收集当前类及父类字段，排除静态字段、编译器生成的字段及标注了 @IgnoreField 的字段。
 * 扫描结果不可修改，支持初始化后的多线程读取。
 */
@Component
@Lazy(false)
@SuppressWarnings("null")
public final class SysFieldPermissionScanner {

  // 模块名称 -> 模块描述
  public static volatile Map<String, String> moduleMap = Collections.emptyMap();

  // 模块名称 ->（字段名 -> 字段名称）
  public static volatile Map<String, Map<String, String>> fieldMap = Collections.emptyMap();

  private SysFieldPermissionScanner() {
    init("com.g00d.api");
  }

  /**
   * 扫描指定包下直接标注了 @SysFieldPermission 的类。
   * 同一个注解值对应的模块描述、字段信息自动合并。
   */
  private static void init(String... basePackages) {
    Map<String, String> moduleMapResult = new LinkedHashMap<>();
    Map<String, Map<String, String>> fieldMapResult = new LinkedHashMap<>();

    // 记录来自有效 @FieldInfo 注解的名称，避免被无注解字段覆盖
    Map<String, Map<String, String>> annotatedNames = new LinkedHashMap<>();

    if (basePackages == null || basePackages.length == 0) {
      return;
    }

    ClassPathScanningCandidateComponentProvider scanner = new ClassPathScanningCandidateComponentProvider(false) {
      @Override
      protected boolean isCandidateComponent(AnnotatedBeanDefinition beanDefinition) {
        // 允许扫描抽象类及静态内部类，排除接口和注解类型
        return beanDefinition.getMetadata().isIndependent()
            && !beanDefinition.getMetadata().isInterface();
      }
    };

    // 只匹配类上直接声明的注解
    scanner.addIncludeFilter(
        (metadataReader, metadataReaderFactory) -> metadataReader.getAnnotationMetadata()
            .hasAnnotation(SysFieldPermission.class.getName()));

    ClassLoader classLoader = ClassUtils.getDefaultClassLoader();

    for (String basePackage : basePackages) {
      if (!StringUtils.hasText(basePackage)) {
        continue;
      }

      for (BeanDefinition beanDefinition : scanner.findCandidateComponents(basePackage.trim())) {
        String className = beanDefinition.getBeanClassName();
        if (className == null) {
          continue;
        }

        try {
          Class<?> clazz = ClassUtils.forName(className, classLoader);
          SysFieldPermission annotation = clazz.getDeclaredAnnotation(SysFieldPermission.class);

          if (annotation == null || !StringUtils.hasText(annotation.value())) {
            continue;
          }

          String key = annotation.value();
          String desc = annotation.desc();

          // 同一模块优先保留非空描述，多个非空描述冲突时保留首次扫描到的描述
          moduleMapResult.merge(key, desc, (existing, incoming) -> StringUtils.hasText(existing) ? existing : incoming);

          Map<String, String> fields = fieldMapResult.computeIfAbsent(
              key, ignored -> new LinkedHashMap<>());
          Map<String, String> names = annotatedNames.computeIfAbsent(
              key, ignored -> new LinkedHashMap<>());

          // 收集当前类和父类字段
          for (Class<?> current = clazz; current != null
              && current != Object.class; current = current.getSuperclass()) {

            for (Field field : current.getDeclaredFields()) {
              if (Modifier.isStatic(field.getModifiers())
                  || field.isSynthetic()
                  || field.isAnnotationPresent(IgnoreField.class)) {
                continue;
              }

              String fieldName = field.getName();
              FieldInfo fieldInfo = field.getDeclaredAnnotation(FieldInfo.class);

              if (fieldInfo != null && StringUtils.hasText(fieldInfo.value())) {
                // 多个有效注解名称冲突时，保留首次扫描到的名称
                names.putIfAbsent(fieldName, fieldInfo.value());
                fields.put(fieldName, names.get(fieldName));
              } else {
                // 未配置名称时回退为字段名，不覆盖已有名称
                fields.putIfAbsent(fieldName, fieldName);
              }
            }
          }
        } catch (ClassNotFoundException | LinkageError e) {
          throw new IllegalStateException("扫描字段权限类失败：" + className, e);
        }
      }
    }

    // 内层和外层 Map 都转为不可修改集合
    Map<String, Map<String, String>> immutableFieldMap = new LinkedHashMap<>();
    fieldMapResult.forEach((key, fields) -> immutableFieldMap.put(
        key,
        Collections.unmodifiableMap(new LinkedHashMap<>(fields))));

    moduleMap = Collections.unmodifiableMap(new LinkedHashMap<>(moduleMapResult));
    fieldMap = Collections.unmodifiableMap(immutableFieldMap);
  }
}