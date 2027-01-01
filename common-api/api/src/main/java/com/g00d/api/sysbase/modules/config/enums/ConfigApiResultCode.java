package com.g00d.api.sysbase.modules.config.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-配置
 */
public enum ConfigApiResultCode implements IApiResultCode {

    IdNotFound(30001, "配置不存在或不可操作"),
    KeyAlreadyExists(30002, "配置键已存在"),
    InvalidInput(30003, "配置键不能为空且最多128个字符，配置值必须提供且最多4096个字符"),
    StatusUnsupported(30004, "配置不支持状态修改");

    private final int code;
    private final String msg;

    /** 绑定配置业务结果码和提示信息。 */
    ConfigApiResultCode(int code, String msg) {
        // 保存接口响应所需的错误码和中文提示。
        this.code = code;
        this.msg = msg;
    }

    /** 获取业务结果码。 */
    @Override
    public Integer getCode() {
        // 返回当前枚举的固定编号。
        return code;
    }

    /** 获取业务提示信息。 */
    @Override
    public String getMsg() {
        // 返回供前端展示的中文提示。
        return msg;
    }
}
