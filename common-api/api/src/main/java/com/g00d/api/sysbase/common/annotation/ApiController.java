package com.g00d.api.sysbase.common.annotation;

import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;
import org.springframework.core.annotation.AliasFor;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
@Documented
@RestController
@RequestMapping
public @interface ApiController {

  /**
   * 请求路径，与@RequestMapping的value属性相同
   */
  @AliasFor(annotation = RequestMapping.class, attribute = "value")
  String[] value() default {};

  /**
   * 是否检查权限
   */
  boolean permission() default true;

}