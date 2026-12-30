package com.g00d.api.sysbase.modules.permission.field.config;

import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Component;
import com.fasterxml.jackson.databind.BeanDescription;
import com.fasterxml.jackson.databind.SerializationConfig;
import com.fasterxml.jackson.databind.ser.BeanPropertyWriter;
import com.fasterxml.jackson.databind.ser.BeanSerializerModifier;
import com.g00d.api.sysbase.modules.auth.context.RequestContext;
import com.g00d.api.sysbase.modules.auth.context.AuthContext;
import com.g00d.api.sysbase.modules.auth.context.FieldPermissionContext;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldPermission;

@Component
public class FieldPermissionSerializerModifier extends BeanSerializerModifier {

  @Override
  public List<BeanPropertyWriter> changeProperties(SerializationConfig config, BeanDescription beanDesc,
      List<BeanPropertyWriter> beanProperties) {

    // 获取类FieldPermission注解
    FieldPermission annotation = beanDesc.getBeanClass().getAnnotation(FieldPermission.class);

    // 没有注解，正常序列化
    if (annotation == null) {
      return beanProperties;
    }

    // 从注解中获取模块名
    String moduleName = annotation.value();

    // 获取当前请求上下文
    AuthContext context = RequestContext.get();

    // 通用的字段权限
    Map<String, FieldPermissionContext> commonFieldPermission = context.getCommonFieldPermission();

    // 当前模块的字段权限
    Map<String, FieldPermissionContext> fieldPermission = context.getFieldPermission();

    // 没有字段权限，正常序列化
    if (fieldPermission == null && commonFieldPermission == null) {
      return beanProperties;
    }

    for (BeanPropertyWriter writer : beanProperties) {

      // 当前字段名
      String fieldName = writer.getName();

      if (commonFieldPermission != null && commonFieldPermission.containsKey(fieldName)) {
        // 通用字段权限匹配
        FieldPermissionContext commonFieldContext = commonFieldPermission.get(fieldName);
        writer.assignSerializer(FieldPermissionSerializer.of(commonFieldContext));

      } else if (fieldPermission != null && fieldPermission.containsKey(fieldName)
          && moduleName.equals(context.getModule())) {
        // 模块名匹配与字段名匹配
        FieldPermissionContext fieldContext = fieldPermission.get(fieldName);
        writer.assignSerializer(FieldPermissionSerializer.of(fieldContext));

      }

    }

    return beanProperties;
  }
}