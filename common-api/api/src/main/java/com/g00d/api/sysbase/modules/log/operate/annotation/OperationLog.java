package com.g00d.api.sysbase.modules.log.operate.annotation;

import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
@Documented
public @interface OperationLog {

  /**
   * 操作
   */
  String value() default "";

  /**
   * 是否保存请求参数
   */
  boolean saveParams() default true;

  /**
   * 是否保存返回结果
   */
  boolean saveResult() default false;
}