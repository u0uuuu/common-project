package com.g00d.api.sysbase.modules.permission.field.annotation;

import java.lang.annotation.Documented;
import java.lang.annotation.Retention;
import java.lang.annotation.Target;
import java.lang.annotation.*;

@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
@Documented
public @interface SysFieldPermission {

  /**
   * 模块名称
   */
  String value();

  /**
   * 模块描述
   */
  String desc() default "";
}
