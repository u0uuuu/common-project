package com.g00d.api.sysbase.common.utils;

import java.util.Collection;

public class CollectionUtils {
  /**
   * 判断集合是否为空
   */
  public static boolean isEmpty(Collection<?> collection) {
    return collection == null || collection.isEmpty();
  }
}
