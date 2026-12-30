package com.g00d.api.sysextend.pay.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.g00d.api.sysbase.common.model.vo.ApiResult;

/**
 * 支付管理
 */
@Tag(name = "支付管理")
@RestController
@RequiredArgsConstructor
@RequestMapping(value = "/payment")
public class PayController {

    /**
     * 发起支付
     */
    @Operation(summary = "发起支付")
    @PostMapping(value = "/start")
    public ApiResult<String> start(@RequestBody String a) {
        return ApiResult.success();
    }

    /**
     * 检查支付是否完成
     */
    @Operation(summary = "检查支付是否完成")
    @PostMapping(value = "/check")
    public ApiResult<String> check(@RequestBody String a) {
        return ApiResult.success();
    }

    /**
     * 支付完成回调
     */
    @Operation(summary = "支付完成回调")
    @PostMapping(value = "/finish-callback")
    public ApiResult<String> finishCallback(@RequestBody String a) {
        return ApiResult.success();
    }

}
