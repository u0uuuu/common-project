package com.g00d.api.sysbase.common.enums;

/**
 * 基础接口返回码
 */
public enum CommonApiResultCode implements IApiResultCode {

  SUCCESS(200, "成功"),
  UNAUTHORIZED(20002, "未授权"),
  FORBIDDEN(20003, "拒绝访问"),
  NOT_FOUND(20004, "未找到"),
  BAD_REQUEST(20005, "请求错误"),
  IdNotFound(20001, "ID不存在");

  private final int code;
  private final String msg;

  CommonApiResultCode(int code, String msg) {
    this.code = code;
    this.msg = msg;
  }

  @Override
  public Integer getCode() {
    return this.code;
  }

  @Override
  public String getMsg() {
    return this.msg;
  }
}