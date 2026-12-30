package com.g00d.api.sysbase.common.utils;

import java.time.Duration;

import com.alicp.jetcache.anno.CacheType;
import com.alicp.jetcache.template.QuickConfig;

public class CacheUtils {

  /**
   * 获取缓存配置
   */
  public static QuickConfig getQuickConfig(String module) {
    return QuickConfig.newBuilder(module + ":")
        .expire(Duration.ofSeconds(100000000))
        .cacheType(CacheType.REMOTE) // two level cache
        .localLimit(500000000)
        .syncLocal(false) // invalidate local cache in all jvm process after update
        .build();
  }

  /**
   * 合成缓存Key
   */
  public static String buildKey(String key) {
    return "Tenant" + ":" + key;
  }

}
