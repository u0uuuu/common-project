package com.g00d.api.sysextend.ai.prompt.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-AI提示词
 */
public enum AiPromptApiResultCode implements IApiResultCode {

    AiPromptIdNotFound(20001, "AI提示词ID不存在");

    private final int code;
    private final String msg;

    AiPromptApiResultCode(int code, String msg) {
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