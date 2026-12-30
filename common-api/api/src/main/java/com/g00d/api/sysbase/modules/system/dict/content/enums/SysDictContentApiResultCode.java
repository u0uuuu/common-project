package com.g00d.api.sysbase.modules.system.dict.content.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-字典内容
 */
public enum SysDictContentApiResultCode implements IApiResultCode {

    SysDictContentIdNotFound(20001, "字典内容ID不存在"),
    NameAlreadyExists(20002, "字典内容名称已存在"),
    CodeAlreadyExists(20003, "字典内容编码已存在");

    private final int code;
    private final String msg;

    SysDictContentApiResultCode(int code, String msg) {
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
