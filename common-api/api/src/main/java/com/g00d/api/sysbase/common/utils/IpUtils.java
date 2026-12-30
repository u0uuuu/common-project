package com.g00d.api.sysbase.common.utils;

import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

/**
 * IP工具类
 */
public class IpUtils {
  /**
   * 获取请求IP
   */
  public static String getRequestIp() {
    ServletRequestAttributes attributes = (ServletRequestAttributes) RequestContextHolder.currentRequestAttributes();
    return attributes.getRequest().getRemoteAddr();
  }

  /**
   * 根据IP获取地址
   */
  public static String getAddrByIp(String ip) {
    return "中国";
  }

  /**
   * 获取请求地址
   */
  public static String getRequestAddr() {
    return getAddrByIp(getRequestIp());
  }

}
