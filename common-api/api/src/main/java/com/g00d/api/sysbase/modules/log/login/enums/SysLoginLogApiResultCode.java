package com.g00d.api.sysbase.modules.log.login.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-登录日志
 */
public enum SysLoginLogApiResultCode implements IApiResultCode {

    SysLoginLogIdNotFound(20001, "登录日志ID不存在");

    private final int code;
    private final String msg;

    SysLoginLogApiResultCode(int code, String msg) {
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