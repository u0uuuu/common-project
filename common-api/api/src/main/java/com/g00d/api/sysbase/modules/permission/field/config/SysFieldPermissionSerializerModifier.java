package com.g00d.api.sysbase.modules.permission.field.config;

import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Component;
import com.fasterxml.jackson.databind.BeanDescription;
import com.fasterxml.jackson.databind.SerializationConfig;
import com.fasterxml.jackson.databind.ser.BeanPropertyWriter;
import com.fasterxml.jackson.databind.ser.BeanSerializerModifier;
import com.g00d.api.sysbase.modules.auth.context.RequestContext;
import com.g00d.api.sysbase.modules.auth.context.SysAuthContext;
import com.g00d.api.sysbase.modules.auth.context.SysFieldPermissionContext;
import com.g00d.api.sysbase.modules.permission.field.annotation.SysFieldPermission;

@Component
public class SysFieldPermissionSerializerModifier extends BeanSerializerModifier {

  @Override
  public List<BeanPropertyWriter> changeProperties(SerializationConfig config, BeanDescription beanDesc,
      List<BeanPropertyWriter> beanProperties) {

    // 获取类SysFieldPermission注解
    SysFieldPermission annotation = beanDesc.getBeanClass().getAnnotation(SysFieldPermission.class);

    // 没有注解，正常序列化
    if (annotation == null) {
      return beanProperties;
    }

    // 从注解中获取模块名
    String moduleName = annotation.value();

    // 获取当前请求上下文
    SysAuthContext context = RequestContext.get();

    // 通用的字段权限
    Map<String, SysFieldPermissionContext> commonFieldPermission = context.getCommonFieldPermission();

    // 当前模块的字段权限
    Map<String, SysFieldPermissionContext> fieldPermission = context.getFieldPermission();

    // 没有字段权限，正常序列化
    if (fieldPermission == null && commonFieldPermission == null) {
      return beanProperties;
    }

    for (BeanPropertyWriter writer : beanProperties) {

      // 当前字段名
      String fieldName = writer.getName();

      if (commonFieldPermission != null && commonFieldPermission.containsKey(fieldName)) {
        // 通用字段权限匹配
        SysFieldPermissionContext commonFieldContext = commonFieldPermission.get(fieldName);
        writer.assignSerializer(SysFieldPermissionSerializer.of(commonFieldContext));

      } else if (fieldPermission != null && fieldPermission.containsKey(fieldName)
          && moduleName.equals(context.getModule())) {
        // 模块名匹配与字段名匹配
        SysFieldPermissionContext fieldContext = fieldPermission.get(fieldName);
        writer.assignSerializer(SysFieldPermissionSerializer.of(fieldContext));

      }

    }

    return beanProperties;
  }
}