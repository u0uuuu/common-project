package com.g00d.api.sysextend.ai.provider.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-AI厂商
 */
public enum AiProviderApiResultCode implements IApiResultCode {

    AiProviderIdNotFound(20001, "AI厂商ID不存在");

    private final int code;
    private final String msg;

    AiProviderApiResultCode(int code, String msg) {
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