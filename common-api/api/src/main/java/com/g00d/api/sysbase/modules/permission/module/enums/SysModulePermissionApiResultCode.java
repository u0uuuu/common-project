package com.g00d.api.sysbase.modules.permission.module.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-模块权限
 */
public enum SysModulePermissionApiResultCode implements IApiResultCode {

    SysModulePermissionIdNotFound(20001, "模块权限ID不存在");

    private final int code;
    private final String msg;

    SysModulePermissionApiResultCode(int code, String msg) {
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