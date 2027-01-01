package com.g00d.api.sysbase.modules.storage.policy.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-存储策略
 */
public enum StoragePolicyApiResultCode implements IApiResultCode {

    IdNotFound(20001, "存储策略ID不存在"),
    NameAlreadyExists(20002, "存储策略名称已存在"),
    CodeAlreadyExists(20003, "存储策略编码已存在"),
    InvalidFields(20004, "请检查路径模板和文件大小限制"),
    InvalidProvider(20005, "请选择已启用的存储位置"),
    NoStatus(20006, "存储策略不支持状态切换");

    private final int code;
    private final String msg;

    /** 初始化业务码与提示。 */
    StoragePolicyApiResultCode(int code, String msg) {
        // 保持响应码与提示信息一一对应。
        this.code = code;
        this.msg = msg;
    }

    /** 获取业务码。 */
    @Override
    public Integer getCode() {
        // 供统一异常处理器构造响应。
        return code;
    }

    /** 获取用户提示。 */
    @Override
    public String getMsg() {
        // 返回当前错误对应的中文说明。
        return msg;
    }
}
