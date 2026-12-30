package com.g00d.api.sysbase.modules.permission.field.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.entity.BaseTenantEntity;
import com.g00d.api.sysbase.modules.permission.field.model.vo.SysFieldPermissionVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-字段权限
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysFieldPermissionVO.class)
@TableName("sysbase_permission_field")
public class SysFieldPermissionEntity extends BaseTenantEntity {

    // ======================================================
    // 业务字段

    /**
     * 目标类型：全部租户、租户、全部用户、全部租户用户、用户、全部角色、角色、全部部门、部门、全部岗位、岗位
     */
    private String targetType;

    /**
     * 目标id：租户id、用户id、角色id、部门id、岗位id
     */
    @JsonSerialize(using = ToStringSerializer.class)
    private Long targetId;

    /**
     * 模块名称
     */
    private String module;

    /**
     * 模块字段名称
     */
    private String field;

    /**
     * 脱敏类型：显示、隐藏、全部星号、密码、md5、sha1、sha256、sha512、base64、hex、url、email、phone、idcard、address
     */
    private String strategy;

    /**
     * 脱敏规则
     */
    private String pattern;

    /**
     * 是否可编辑
     */
    private Boolean editable;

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
