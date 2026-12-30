package com.g00d.api.sysbase.modules.permission.role.model.vo;

import com.g00d.api.sysbase.common.model.vo.BaseVO;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldInfo;
import com.g00d.api.sysbase.modules.permission.field.annotation.SysFieldPermission;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 视图类-角色
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@SysFieldPermission(value = "SysRole", desc = "角色管理")
public class SysRoleVO extends BaseVO {

    // ======================================================
    // 业务字段

    /**
     * 角色名称
     */
    @FieldInfo("角色名称")
    private String name;

    /**
     * 角色编码
     */
    @FieldInfo("角色编码")
    private String code;

    /**
     * 角色类型
     */
    @FieldInfo("角色类型")
    private String type;

    /**
     * 显示顺序
     */
    @FieldInfo("显示顺序")
    private Integer sort;

    /**
     * 数据范围
     */
    @FieldInfo("数据范围")
    private String dataScope;

    /**
     * 状态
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

    // ======================================================
    // 附加字段

    // ======================================================

}
