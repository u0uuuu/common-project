package com.g00d.api.sysextend.sms.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.g00d.api.sysbase.common.model.vo.ApiResult;

/**
 * 短信管理
 */
@Tag(name = "短信管理")
@RestController
@RequiredArgsConstructor
@RequestMapping(value = "/sms")
public class SmsController {

    /**
     * 发送短信
     */
    @Operation(summary = "发送短信")
    @PostMapping(value = "/send")
    public ApiResult<String> send(@RequestBody String sendSmsBo) {
        return ApiResult.success();
    }

}
