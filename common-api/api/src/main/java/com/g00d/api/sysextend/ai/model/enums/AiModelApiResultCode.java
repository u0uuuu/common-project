package com.g00d.api.sysextend.ai.model.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-AI模型
 */
public enum AiModelApiResultCode implements IApiResultCode {

    AiModelIdNotFound(20001, "AI模型ID不存在");

    private final int code;
    private final String msg;

    AiModelApiResultCode(int code, String msg) {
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