package com.g00d.api.sysextend.wechat.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

import com.g00d.api.sysbase.common.model.vo.ApiResult;

/**
 * 微信管理
 */
@Tag(name = "微信管理")
@RequiredArgsConstructor
@RequestMapping(value = "/wechat")
public class WeChatController {

    /**
     * 微信公众号-接收到事件
     */
    @Operation(summary = "微信公众号-接收到事件")
    @PostMapping(value = "/platform/receive-event-callback")
    public ApiResult<String> receiveEventCallback(@RequestBody String msg) {
        return ApiResult.success();
    }

    /**
     * 微信公众号-接收到消息
     */
    @Operation(summary = "微信公众号-接收到消息")
    @PostMapping(value = "/platform/receive-message-callback")
    public ApiResult<String> receiveMessageCallback(@RequestBody String msg) {
        return ApiResult.success();
    }

    /**
     * 微信公众号-推送消息
     */
    @Operation(summary = "微信公众号-推送消息")
    @PostMapping(value = "/platform/push-message")
    public ApiResult<String> pushMessage(@RequestBody String msg) {
        return ApiResult.success();
    }

}
