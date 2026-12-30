package com.g00d.api.sysbase.common.config.cors;

import org.springframework.context.annotation.Configuration;
import org.springframework.lang.NonNull;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {

  @Override
  public void addCorsMappings(@NonNull CorsRegistry registry) {

    registry.addMapping("/**")
        // 允许所有来源
        .allowedOriginPatterns("*")

        // 允许请求方法
        .allowedMethods(
            "GET",
            "POST",
            "PUT",
            "DELETE",
            "PATCH",
            "OPTIONS")

        // 允许请求头
        .allowedHeaders("*")

        // 暴露响应头
        .exposedHeaders("*")

        // 是否允许携带 Cookie
        .allowCredentials(true)

        // 预检请求缓存时间
        .maxAge(3600);
  }
}
