package com.g00d.api.sysbase.common.config.sql.plugin.tenant;

import com.baomidou.mybatisplus.annotation.TableName;
import com.baomidou.mybatisplus.annotation.TableField;
import lombok.Getter;
import java.lang.reflect.Field;
import java.lang.reflect.Modifier;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import org.springframework.beans.factory.annotation.AnnotatedBeanDefinition;
import org.springframework.beans.factory.config.BeanDefinition;
import org.springframework.context.annotation.ClassPathScanningCandidateComponentProvider;
import org.springframework.core.type.filter.AnnotationTypeFilter;
import org.springframework.stereotype.Component;
import org.springframework.util.ClassUtils;

/**
 * 启动时扫描带有显式 @TableName 的实体，按租户、部门持久化字段登记表名。
 * 不推导默认表名；租户插件仅对已登记的租户表追加租户条件。
 */

@Getter
@Component
public class TableNameRegistry {
  /** 包含租户字段的表。 */
  private final List<String> tablesWithTenantId;
  /** 包含部门字段的表，可同时属于包含租户字段的表。 */
  private final List<String> tablesWithDeptId;

  public TableNameRegistry() {
    this("com.g00d.api");
  }

  /** 使用指定包完成登记，也便于对独立实体集合进行验证。 */
  @SuppressWarnings("null")
  TableNameRegistry(String basePackage) {
    // 1. 一次扫描得到按表名排序的字段信息；同一张表只保留一份登记。
    Map<String, EntityFields> tables = init(basePackage);
    // 2. 分别收集租户表和部门表；生成不可修改列表，避免运行时被意外改写。
    tablesWithTenantId = tables.entrySet().stream()
        .filter(entry -> entry.getValue().tenantId()).map(Map.Entry::getKey).toList();
    tablesWithDeptId = tables.entrySet().stream()
        .filter(entry -> entry.getValue().deptId()).map(Map.Entry::getKey).toList();

    // System.out.println("====================================");
    // System.out.println("包含租户字段的表：");
    // for (String tableName : tablesWithTenantId) {
    // System.out.println(tableName);
    // }

    // System.out.println("====================================");
    // System.out.println("包含部门字段的表：");
    // for (String tableName : tablesWithDeptId) {
    // System.out.println(tableName);
    // }
  }

  /**
   * 扫描指定包及其子包，收集实体表名和字段信息。
   *
   * @param basePackage 扫描的基础包路径，包含其子包
   * @return 按表名排序、去重的字段分类
   */
  private Map<String, EntityFields> init(String basePackage) {
    if (basePackage == null || basePackage.isBlank()) {
      throw new IllegalArgumentException("实体扫描包不能为空");
    }
    // 1. 创建类路径扫描器，关闭默认的 Spring 组件过滤规则，仅使用后续添加的规则。
    ClassPathScanningCandidateComponentProvider scanner = new ClassPathScanningCandidateComponentProvider(false) {
      @SuppressWarnings("null")
      @Override
      protected boolean isCandidateComponent(AnnotatedBeanDefinition beanDefinition) {
        // 接受可独立存在的非接口类型，不要求实体带有 Spring 组件注解。
        return beanDefinition.getMetadata().isIndependent() && !beanDefinition.getMetadata().isInterface();
      }
    };
    // 2. 仅筛选带有 MyBatis-Plus @TableName 注解的类型。
    scanner.addIncludeFilter(new AnnotationTypeFilter(TableName.class));
    // 3. TreeMap 保证去重和稳定顺序，同时准备加载实体类所需的类加载器。
    Map<String, EntityFields> tables = new TreeMap<>();
    ClassLoader classLoader = ClassUtils.getDefaultClassLoader();
    // 4. 遍历基础包及其子包中的候选类型。
    for (BeanDefinition definition : scanner.findCandidateComponents(basePackage)) {
      String className = definition.getBeanClassName();
      // 缺少类名时终止初始化，避免形成不完整的登记结果。
      if (className == null) {
        throw new IllegalStateException("扫描到的实体缺少类名：" + definition);
      }
      try {
        // 5. 加载类元信息，false 表示不触发实体类的静态初始化。
        Class<?> entityClass = Class.forName(className, false, classLoader);
        // 6. 读取显式配置的表名，不推导未配置的默认表名。
        TableName annotation = entityClass.getAnnotation(TableName.class);
        if (annotation == null || annotation.value().isBlank()) {
          continue;
        }
        // 7. 保留 schema，分别检查租户和部门字段，避免租户判断提前跳过部门登记。
        String tableName = annotation.schema().isBlank()
            ? annotation.value()
            : annotation.schema() + "." + annotation.value();
        EntityFields fields = new EntityFields(hasTenantId(entityClass), hasDeptId(entityClass));
        EntityFields previous = tables.putIfAbsent(tableName, fields);
        // 8. 同一表的多个实体必须分类一致，避免无租户实体覆盖租户表的过滤规则。
        if (previous != null && !previous.equals(fields)) {
          throw new IllegalStateException("同一表的实体租户或部门字段配置不一致：" + tableName + "，实体：" + className);
        }
      } catch (ClassNotFoundException | LinkageError e) {
        // 实体类或其依赖加载失败时立即抛出异常，并保留类名和原始异常供排查。
        throw new IllegalStateException("加载实体类失败：" + className, e);
      }
    }
    return tables;
  }

  /**
   * 判断实体类及其父类是否存在名为 tenantId 的持久化字段。
   */
  private boolean hasTenantId(Class<?> entityClass) {
    return hasPersistentField(entityClass, "tenantId");
  }

  /**
   * 判断实体类及其父类是否存在名为 deptId 的持久化字段。
   */
  private boolean hasDeptId(Class<?> entityClass) {
    return hasPersistentField(entityClass, "deptId");
  }

  /** 按 Java 字段名判断，不推导自定义数据库列名。 */
  private boolean hasPersistentField(Class<?> entityClass, String fieldName) {
    // 1. 从实体自身逐级向上检查，遍历到 Object 或继承链末尾时停止。
    for (Class<?> current = entityClass; current != null
        && current != Object.class; current = current.getSuperclass()) {
      // 2. 获取当前类声明的全部字段；父类字段由外层循环单独检查。
      for (Field field : current.getDeclaredFields()) {
        // 3. 静态、transient 和编译器生成字段不参与持久化映射。
        int modifiers = field.getModifiers();
        if (!fieldName.equals(field.getName()) || Modifier.isStatic(modifiers)
            || Modifier.isTransient(modifiers) || field.isSynthetic()) {
          continue;
        }
        // 4. 子类同名实例字段优先；显式排除的字段不回退为父类字段。
        TableField annotation = field.getAnnotation(TableField.class);
        return annotation == null || annotation.exist();
      }
    }
    // 5. 遍历完整个继承链仍未命中，说明不存在对应的持久化字段。
    return false;
  }

  /** 同一表对应的字段分类，用于检测多个实体之间的配置冲突。 */
  private record EntityFields(boolean tenantId, boolean deptId) {
  }

}
