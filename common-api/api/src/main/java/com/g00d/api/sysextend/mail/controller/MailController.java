package com.g00d.api.sysextend.mail.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.g00d.api.sysbase.common.model.vo.ApiResult;

/**
 * 邮件管理
 */
@Tag(name = "邮件管理")
@RestController
@RequiredArgsConstructor
@RequestMapping(value = "/mail")
public class MailController {

    /**
     * 发送邮件
     */
    @Operation(summary = "发送邮件")
    @PostMapping(value = "/send")
    public ApiResult<String> send(@RequestBody String sendMailBo) {
        return ApiResult.success();
    }

}
