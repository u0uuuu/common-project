package com.g00d.api.sysbase.modules.tag.content.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-标签内容
 */
public enum SysTagContentApiResultCode implements IApiResultCode {

    IdNotFound(29101, "标签内容不存在或不可操作"),
    NameAlreadyExists(29102, "标签内容名称已存在"),
    CodeAlreadyExists(29103, "标签内容编码已存在"),
    InvalidInput(29104, "请检查标签内容的必填字段、长度、颜色（#RRGGBB）、排序和状态"),
    TitleNotFound(29105, "所属标签标题不存在或不可见"),
    InvalidParent(29106, "上级标签不存在或不属于当前标题"),
    CircularParent(29107, "不能将自己或下级标签设为上级"),
    HasChildren(29108, "请先移走或删除下级标签，再删除当前标签或变更所属标题");

    private final int code;
    private final String msg;

    /** 绑定标签内容业务结果码和提示信息。 */
    SysTagContentApiResultCode(int code, String msg) {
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
