package com.g00d.api.sysbase.modules.system.dept.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-部门
 */
public enum SysDeptApiResultCode implements IApiResultCode {

    IdNotFound(20001, "部门ID不存在"),
    CodeAlreadyExists(20002, "部门编码已存在");

    private final int code;
    private final String msg;

    SysDeptApiResultCode(int code, String msg) {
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
