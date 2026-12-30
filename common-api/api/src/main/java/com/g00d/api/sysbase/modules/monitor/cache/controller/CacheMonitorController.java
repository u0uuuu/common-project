package com.g00d.api.sysbase.modules.monitor.cache.controller;

import com.g00d.api.sysbase.common.model.vo.ApiResult;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * 缓存监控
 */
@RestController
@RequiredArgsConstructor
@RequestMapping(value = "/monitor")
public class CacheMonitorController {

  /**
   * 获取缓存信息
   */
  @PostMapping(value = "/cache")
  public ApiResult<Void> cache() {
    return ApiResult.success();
  }

}
