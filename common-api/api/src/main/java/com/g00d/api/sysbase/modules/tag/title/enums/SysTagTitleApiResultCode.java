package com.g00d.api.sysbase.modules.tag.title.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-标签标题
 */
public enum SysTagTitleApiResultCode implements IApiResultCode {

    IdNotFound(29001, "标签标题不存在或不可操作"),
    NameAlreadyExists(29002, "标签标题名称已存在"),
    CodeAlreadyExists(29003, "标签标题编码已存在"),
    InvalidInput(29004, "请检查标签标题的必填字段、长度、排序和状态"),
    InUse(29005, "请先移走或删除标题下的标签内容");

    private final int code;
    private final String msg;

    /** 绑定标签标题业务结果码和提示信息。 */
    SysTagTitleApiResultCode(int code, String msg) {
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
