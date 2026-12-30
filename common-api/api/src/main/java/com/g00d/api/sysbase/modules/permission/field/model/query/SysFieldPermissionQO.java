package com.g00d.api.sysbase.modules.permission.field.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-字段权限
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class SysFieldPermissionQO extends BaseQuery {

    // ======================================================
    // 业务字段

    /**
     * 目标类型：租户、用户、角色、部门、岗位
     */
    private String targetType;

    /**
     * 目标名称
     */
    private String targetName;

    /**
     * 模块名称：租户、用户、角色、部门、岗位
     */
    private String moduleName;

    /**
     * 模块字段名称
     */
    private String fieldName;

    /**
     * 脱敏类型：不脱敏、部分脱敏、不显示、全部星号、md5、sha1、sha256、sha512、base64、hex、url、email、phone、idcard、address
     */
    private String maskStrategy;

    /**
     * 脱敏规则
     */
    private String maskPattern;

    /**
     * 是否可编辑
     */
    private Boolean editable;

    /**
     * 是否可读
     */
    private Boolean readable;

    /**
     * 优先级
     */
    private Integer priority;

    /**
     * 状态
     */
    private Integer status;

    /**
     * 描述
     */
    private String description;

    /**
     * 备注
     */
    private String remark;

    // ======================================================
    // 关联字段

    // ======================================================
    // 附加字段

    // ======================================================

}
