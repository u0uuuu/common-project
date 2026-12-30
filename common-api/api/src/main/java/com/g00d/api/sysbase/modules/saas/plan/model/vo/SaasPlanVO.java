package com.g00d.api.sysbase.modules.saas.plan.model.vo;

import java.util.List;

import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.vo.BaseVO;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldInfo;
import com.g00d.api.sysbase.modules.permission.field.annotation.IgnoreField;
import com.g00d.api.sysbase.modules.permission.field.annotation.SysFieldPermission;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 视图类-Saas套餐
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@SysFieldPermission(value = "SaasPlan", desc = "Saas套餐")
public class SaasPlanVO extends BaseVO {

    // ======================================================
    // 业务字段

    /**
     * Saas套餐名称
     */
    @FieldInfo("Saas套餐名称")
    private String name;

    /**
     * Saas套餐编码
     */
    @FieldInfo("Saas套餐编码")
    private String code;

    /**
     * Saas套餐类型
     */
    @FieldInfo("Saas套餐类型")
    private String type;

    /**
     * 用户数限制
     */
    @FieldInfo("用户数限制")
    private Long userLimit;

    /**
     * 部门数限制
     */
    @FieldInfo("部门数限制")
    private Long deptLimit;

    /**
     * 岗位数限制
     */
    @FieldInfo("岗位数限制")
    private Long postLimit;

    /**
     * 角色数限制
     */
    @FieldInfo("角色数限制")
    private Long roleLimit;

    /**
     * Saas套餐价格
     */
    @FieldInfo("Saas套餐价格")
    private String price;

    /**
     * 状态,0停用1启用
     */
    @FieldInfo("状态")
    private Integer status;

    /**
     * 备注
     */
    @FieldInfo("备注")
    private String remark;

    // ======================================================
    // 关联字段

    /**
     * 权限列表
     */
    @IgnoreField
    @JsonSerialize(contentUsing = ToStringSerializer.class)
    private List<Long> permissions;

    // ======================================================
    // 附加字段


    // ======================================================

}
