package com.g00d.api.sysbase.common.utils;

import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import jakarta.servlet.http.HttpServletRequest;

public class RequestUtils {

  /**
   * 获取当前请求
   */
  public static HttpServletRequest getRequest() {
    ServletRequestAttributes attributes = (ServletRequestAttributes) RequestContextHolder.currentRequestAttributes();
    return attributes.getRequest();
  }

  /**
   * 获取当前请求的User-Agent
   */
  public static String getUserAgent() {
    ServletRequestAttributes attributes = (ServletRequestAttributes) RequestContextHolder.currentRequestAttributes();
    return attributes.getRequest().getHeader("User-Agent");
  }

  /**
   * 请求路径
   */
  public static String getRequestURI() {
    ServletRequestAttributes attributes = (ServletRequestAttributes) RequestContextHolder.currentRequestAttributes();
    return attributes.getRequest().getRequestURI();
  }

  /**
   * 请求方法
   */
  public static String getRequestMethod() {
    ServletRequestAttributes attributes = (ServletRequestAttributes) RequestContextHolder.currentRequestAttributes();
    return attributes.getRequest().getMethod();
  }

  /**
   * 请求操作系统
   */
  public static String getOs() {
    return "Windows";
  }

  /**
   * 请求浏览器
   */
  public static String getBrowser() {
    return "Chrome";
  }

  /**
   * 请求IP
   */
  public static String getIp() {
    ServletRequestAttributes attributes = (ServletRequestAttributes) RequestContextHolder.currentRequestAttributes();
    return attributes.getRequest().getRemoteAddr();
  }

  /**
   * 请求位置
   */
  public static String getLocation() {
    return "中国";
  }

}
