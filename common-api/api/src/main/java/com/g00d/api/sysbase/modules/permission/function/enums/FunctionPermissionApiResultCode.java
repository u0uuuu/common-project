package com.g00d.api.sysbase.modules.permission.function.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-功能权限
 */
public enum FunctionPermissionApiResultCode implements IApiResultCode {

    FunctionPermissionIdNotFound(20001, "功能权限ID不存在");

    private final int code;
    private final String msg;

    FunctionPermissionApiResultCode(int code, String msg) {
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