package com.g00d.api.sysbase.modules.permission.field.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-字段权限
 */
public enum SysFieldPermissionApiResultCode implements IApiResultCode {

    SysFieldPermissionIdNotFound(20001, "字段权限ID不存在");

    private final int code;
    private final String msg;

    SysFieldPermissionApiResultCode(int code, String msg) {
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