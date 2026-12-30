package com.g00d.api.sysbase.modules.monitor.serverinfo.controller;

import com.g00d.api.sysbase.common.model.vo.ApiResult;
import com.g00d.api.sysbase.modules.permission.role.model.vo.SysRoleVO;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * 服务监控
 */
@Tag(name = "服务监控")
@RestController
@RequiredArgsConstructor
@RequestMapping(value = "/service-monitor")
public class ServiceMonitorController {

    /**
     * 获取服务信息
     */
    @Operation(summary = "获取服务信息")
    @PostMapping(value = "/info")
    public ApiResult<SysRoleVO> info(@RequestBody String roleQuery) {
        return ApiResult.success();
    }

}
