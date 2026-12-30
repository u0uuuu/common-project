package com.g00d.api.sysbase.modules.permission.module.exception.handler;

import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.g00d.api.sysbase.common.model.vo.ApiResult;

import cn.dev33.satoken.exception.NotPermissionException;
import jakarta.servlet.http.HttpServletRequest;

/**
 * 权限异常处理
 */

@RestControllerAdvice
public class PermissionExceptionHandler {

  /**
   * 异常处理——没有权限
   */
  @ExceptionHandler(value = NotPermissionException.class)
  public ApiResult<Void> handleAlreadyExistSysPostCodeException(HttpServletRequest req,
      NotPermissionException e) {
    return ApiResult.builder(111, e.toString());
  }

}