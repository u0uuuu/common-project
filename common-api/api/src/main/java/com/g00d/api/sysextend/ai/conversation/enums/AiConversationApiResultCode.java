package com.g00d.api.sysextend.ai.conversation.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-AI会话
 */
public enum AiConversationApiResultCode implements IApiResultCode {

    AiConversationIdNotFound(20001, "AI会话管理ID不存在");

    private final int code;
    private final String msg;

    AiConversationApiResultCode(int code, String msg) {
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