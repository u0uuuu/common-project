package com.g00d.api.sysbase.modules.auth.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 认证模块返回码
 */
public enum SysAuthApiResultCode implements IApiResultCode {
  NotLogin(10001, "未登录"),
  WrongPassword(10002, "用户名或密码错误"),
  WrongRole(10003, "用户未分配角色,无法登录"),
  ;

  /**
   * 状态码
   */
  private final int code;

  /**
   * 描述信息
   */
  private final String msg;

  SysAuthApiResultCode(int code, String msg) {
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
