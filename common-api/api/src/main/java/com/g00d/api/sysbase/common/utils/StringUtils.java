package com.g00d.api.sysbase.common.utils;

public class StringUtils {
  /**
   * 移除字符串末尾的指定后缀。
   */
  public static String removeSuffix(String value, String suffix) {
    if (value == null || suffix == null || suffix.isEmpty()) {
      return value;
    }
    String result = value.endsWith(suffix)
        ? value.substring(0, value.length() - suffix.length())
        : value;
    return result;
  }
}
