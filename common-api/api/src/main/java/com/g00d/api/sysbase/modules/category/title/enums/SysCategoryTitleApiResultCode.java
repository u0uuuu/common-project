package com.g00d.api.sysbase.modules.category.title.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-分类标题
 */
public enum SysCategoryTitleApiResultCode implements IApiResultCode {

    IdNotFound(28001, "分类标题不存在或不可操作"),
    NameAlreadyExists(28002, "分类标题名称已存在"),
    CodeAlreadyExists(28003, "分类标题编码已存在"),
    InvalidInput(28004, "请检查分类标题的必填字段、长度、排序和状态"),
    InUse(28005, "请先移走或删除标题下的分类内容");

    private final int code;
    private final String msg;

    /** 绑定分类业务结果码和提示信息。 */
    SysCategoryTitleApiResultCode(int code, String msg) {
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
