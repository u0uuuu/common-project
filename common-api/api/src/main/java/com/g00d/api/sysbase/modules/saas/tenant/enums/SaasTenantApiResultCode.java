package com.g00d.api.sysbase.modules.saas.tenant.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-Saas租户
 */
public enum SaasTenantApiResultCode implements IApiResultCode {

    SaasTenantIdNotFound(20001, "Saas租户ID不存在");

    private final int code;
    private final String msg;

    /** 初始化Saas租户业务结果码及提示信息。 */
    SaasTenantApiResultCode(int code, String msg) {
        // 保存结果码与提示信息的对应关系。
        this.code = code;
        this.msg = msg;
    }

    /** 获取Saas租户业务结果码。 */
    @Override
    public Integer getCode() {
        // 返回当前枚举项对应的结果码。
        return this.code;
    }

    /** 获取Saas租户业务提示信息。 */
    @Override
    public String getMsg() {
        // 返回当前枚举项对应的提示信息。
        return this.msg;
    }
}