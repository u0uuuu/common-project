package com.g00d.api.sysbase.modules.category.content.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-分类内容
 */
public enum SysCategoryContentApiResultCode implements IApiResultCode {

    IdNotFound(28101, "分类内容不存在或不可操作"),
    NameAlreadyExists(28102, "分类内容名称已存在"),
    CodeAlreadyExists(28103, "分类内容编码已存在"),
    InvalidInput(28104, "请检查分类内容的必填字段、长度、排序和状态"),
    TitleNotFound(28105, "所属分类标题不存在或不属于当前租户"),
    InvalidParent(28106, "上级分类不存在或不属于当前标题"),
    CircularParent(28107, "不能将自己或下级分类设为上级"),
    HasChildren(28108, "请先移走或删除下级分类，再删除当前分类或变更所属标题");

    private final int code;
    private final String msg;

    /** 绑定分类业务结果码和提示信息。 */
    SysCategoryContentApiResultCode(int code, String msg) {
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
