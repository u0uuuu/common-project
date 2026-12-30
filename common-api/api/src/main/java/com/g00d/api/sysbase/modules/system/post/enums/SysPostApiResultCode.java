package com.g00d.api.sysbase.modules.system.post.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-岗位
 */
public enum SysPostApiResultCode implements IApiResultCode {

    IdNotFound(20001, "岗位ID不存在"),
    NameAlreadyExists(20002, "岗位名称已存在"),
    CodeAlreadyExists(20003, "岗位编码已存在");

    private final int code;
    private final String msg;

    SysPostApiResultCode(int code, String msg) {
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
