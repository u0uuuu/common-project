package com.g00d.api.sysbase.modules.system.dict.title.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-字典标题
 */
public enum SysDictTitleApiResultCode implements IApiResultCode {

    IdNotFound(20001, "字典标题ID不存在"),
    NameAlreadyExists(20002, "字典标题名称已存在"),
    CodeAlreadyExists(20003, "字典标题编码已存在");

    private final int code;
    private final String msg;

    /**
     * 初始化字典标题业务错误码和提示信息。
     *
     * @param code 错误码
     * @param msg  提示信息
     */
    SysDictTitleApiResultCode(int code, String msg) {
        // 1. 保存错误码。
        this.code = code;
        // 2. 保存提示信息。
        this.msg = msg;
    }

    /**
     * 获取错误码。
     *
     * @return 错误码
     */
    @Override
    public Integer getCode() {
        // 1. 返回错误码。
        return this.code;
    }

    /**
     * 获取提示信息。
     *
     * @return 提示信息
     */
    @Override
    public String getMsg() {
        // 1. 返回提示信息。
        return this.msg;
    }
}
