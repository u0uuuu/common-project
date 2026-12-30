package com.g00d.api.sysbase.modules.system.user.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-用户
 */
public enum SysUserApiResultCode implements IApiResultCode {

    SysUserIdNotFound(20001, "用户ID不存在");

    private final int code;
    private final String msg;

    SysUserApiResultCode(int code, String msg) {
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