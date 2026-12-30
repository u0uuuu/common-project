package com.g00d.api.sysextend.ai.chat.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-AI对话
 */
public enum AiChatApiResultCode implements IApiResultCode {

    AiChatIdNotFound(20001, "AI对话ID不存在");

    private final int code;
    private final String msg;

    AiChatApiResultCode(int code, String msg) {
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