package com.g00d.api.sysbase.modules.monitor.onlineuser.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-在线用户
 */
public enum SysOnlineUserApiResultCode implements IApiResultCode {

    SysOnlineUserIdNotFound(20001, "在线用户ID不存在");

    private final int code;
    private final String msg;

    SysOnlineUserApiResultCode(int code, String msg) {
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