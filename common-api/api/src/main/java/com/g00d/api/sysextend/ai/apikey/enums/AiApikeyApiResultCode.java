package com.g00d.api.sysextend.ai.apikey.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-AI密钥
 */
public enum AiApikeyApiResultCode implements IApiResultCode {

    AiApikeyIdNotFound(20001, "AI密钥ID不存在");

    private final int code;
    private final String msg;

    AiApikeyApiResultCode(int code, String msg) {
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