package com.g00d.api.sysbase.modules.monitor.server.controller;

import com.g00d.api.sysbase.common.model.vo.ApiResult;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * 服务监控
 */
@RestController
@RequiredArgsConstructor
@RequestMapping(value = "/monitor")
public class ServerMonitorController {

    /**
     * 获取服务信息
     */
    @PostMapping(value = "/server")
    public ApiResult<Void> server() {
        return ApiResult.success();
    }

}
