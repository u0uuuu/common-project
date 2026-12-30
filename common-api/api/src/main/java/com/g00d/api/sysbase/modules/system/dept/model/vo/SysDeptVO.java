package com.g00d.api.sysbase.modules.system.dept.model.vo;

import java.util.List;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.vo.ISortable;
import com.g00d.api.sysbase.common.model.vo.ITreeNode;
import com.g00d.api.sysbase.common.model.vo.BaseVO;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldInfo;
import com.g00d.api.sysbase.modules.permission.field.annotation.IgnoreField;
import com.g00d.api.sysbase.modules.permission.field.annotation.SysFieldPermission;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 视图类-部门
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@SysFieldPermission(value = "SysDept", desc = "部门管理")
public class SysDeptVO extends BaseVO implements ITreeNode<SysDeptVO>, ISortable {

    // ======================================================
    // 业务字段

    /**
     * 父级部门id
     */
    @IgnoreField
    @JsonSerialize(using = ToStringSerializer.class)
    private Long parentId;

    /**
     * 部门名称
     */
    @FieldInfo("部门名称")
    private String name;

    /**
     * 部门编码
     */
    @FieldInfo("部门编码")
    private String code;

    /**
     * 排序
     */
    @FieldInfo("排序")
    private Integer sort;

    /**
     * 部门描述
     */
    @FieldInfo("部门描述")
    private String description;

    /**
     * 部门负责人
     */
    @FieldInfo("部门负责人")
    private String header;

    /**
     * 部门联系电话
     */
    @FieldInfo("部门联系电话")
    private String phone;

    /**
     * 部门邮箱地址
     */
    @FieldInfo("部门邮箱地址")
    private String mail;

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
    // 附加字段

    /**
     * 子元素
     */
    @IgnoreField
    private List<SysDeptVO> children;

    // ======================================================

}
