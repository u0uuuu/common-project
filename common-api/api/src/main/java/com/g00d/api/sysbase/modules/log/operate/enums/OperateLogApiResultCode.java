package com.g00d.api.sysbase.modules.log.operate.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-操作日志
 */
public enum OperateLogApiResultCode implements IApiResultCode {

    OperateLogIdNotFound(20001, "操作日志ID不存在");

    private final int code;
    private final String msg;

    OperateLogApiResultCode(int code, String msg) {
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