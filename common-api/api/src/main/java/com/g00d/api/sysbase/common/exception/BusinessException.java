package com.g00d.api.sysbase.common.exception;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

import lombok.Data;
import lombok.EqualsAndHashCode;

/**
 * 通用业务异常
 */

@Data
@EqualsAndHashCode(callSuper = false)
public class BusinessException extends RuntimeException {

  /**
   * 错误码
   */
  private final Integer code;

  /**
   * 错误消息
   */
  private final String msg;

  public BusinessException(Integer code, String msg) {
    super(msg);
    this.code = code;
    this.msg = msg;
  }

  public BusinessException(IApiResultCode resultCode) {
    super(resultCode.getMsg());
    this.code = resultCode.getCode();
    this.msg = resultCode.getMsg();
  }

  public static BusinessException of(IApiResultCode resultCode) {
    return new BusinessException(resultCode);
  }

  public static BusinessException of(Integer code, String message) {
    return new BusinessException(code, message);
  }
}