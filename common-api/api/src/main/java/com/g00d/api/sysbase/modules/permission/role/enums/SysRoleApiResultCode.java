package com.g00d.api.sysbase.modules.permission.role.enums;

import com.g00d.api.sysbase.common.enums.IApiResultCode;

/**
 * 接口返回码-角色
 */
public enum SysRoleApiResultCode implements IApiResultCode {

    IdNotFound(20001, "角色ID不存在"),
    NameAlreadyExists(20002, "角色名称已存在"),
    CodeAlreadyExists(20003, "角色编码已存在"),

    /** 未提交角色权限配置。 */
    PermissionParamsRequired(20004, "角色权限参数不能为空"),
    /** 提交的权限记录不存在或不可访问。 */
    PermissionNotFound(20005, "关联权限不存在或不可访问"),
    /** 权限关联批量写入结果与预期数量不一致。 */
    PermissionSaveFailed(20006, "保存角色权限关联失败，批量写入结果与关联数量不一致"),
    /** 未提交角色数据范围配置。 */
    DataScopeParamsRequired(20007, "角色数据范围参数不能为空"),
    /** 未填写有效的数据范围。 */
    DataScopeRequired(20008, "角色数据范围不能为空"),
    /** 提交的部门记录不存在或不可访问。 */
    DeptNotFound(20009, "关联部门不存在或不可访问"),
    /** 角色缺少租户归属，不能建立部门关联。 */
    TenantIdRequired(20010, "角色租户ID不能为空"),
    /** 部门与角色不属于同一租户。 */
    DeptTenantMismatch(20011, "关联部门不属于角色租户"),
    /** 角色主表的数据范围更新失败。 */
    DataScopeUpdateFailed(20012, "更新角色数据范围失败"),
    /** 部门关联批量写入结果与预期数量不一致。 */
    DeptSaveFailed(20013, "保存角色部门关联失败，批量写入结果与关联数量不一致"),
    /** 角色删除数量与预期数量不一致。 */
    DeleteFailed(20014, "删除角色失败，影响行数与角色数量不一致"),
    /** ID列表包含空ID或非正数ID。 */
    InvalidIdList(20015, "ID列表必须包含有效的正整数ID");

    private final int code;
    private final String msg;

    /**
     * 初始化角色业务错误码及提示信息。
     *
     * @param code 错误码
     * @param msg  提示信息
     */
    SysRoleApiResultCode(int code, String msg) {
        // 1. 保存错误码。
        this.code = code;
        // 2. 保存提示信息。
        this.msg = msg;
    }

    /** 获取角色业务错误码。 */
    @Override
    public Integer getCode() {
        // 1. 返回错误码。
        return this.code;
    }

    /** 获取角色业务错误提示。 */
    @Override
    public String getMsg() {
        // 1. 返回提示信息。
        return this.msg;
    }
}
