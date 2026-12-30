package com.g00d.api.sysbase.modules.file.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-文件管理
 */
public enum SysFileApiResultCode implements IApiResultCode {

    SysFileIdNotFound(20001, "文件管理ID不存在");

    private final int code;
    private final String msg;

    SysFileApiResultCode(int code, String msg) {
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