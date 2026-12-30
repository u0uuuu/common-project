package com.g00d.api.sysbase.modules.captcha.controller;

import org.springframework.web.bind.annotation.PostMapping;

import com.g00d.api.sysbase.common.model.vo.ApiResult;

import io.swagger.v3.oas.annotations.parameters.RequestBody;

public class CaptchaController {
  /**
   * 发送验证码
   */
  @PostMapping("/send-captcha")
  public ApiResult<String> sendCaptcha(@RequestBody String phoneNumber) {
    return ApiResult.success();
  }
}
