package com.g00d.api.sysbase.modules.auth.exception.handler;

import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.g00d.api.sysbase.common.model.vo.ApiResult;
import com.g00d.api.sysbase.modules.auth.enums.SysAuthApiResultCode;

import cn.dev33.satoken.exception.NotLoginException;
import jakarta.servlet.http.HttpServletRequest;

/**
 * 认证异常处理
 */

@RestControllerAdvice
public class AuthExceptionHandler {

  /**
   * 未登录异常
   */
  @ExceptionHandler(value = NotLoginException.class)
  public ApiResult<Void> handleNotLoginException(HttpServletRequest req, NotLoginException e) {
    return ApiResult.builder(SysAuthApiResultCode.NotLogin);
  }

}