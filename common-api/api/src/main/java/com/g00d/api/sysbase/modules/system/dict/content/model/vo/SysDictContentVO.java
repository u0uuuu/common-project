package com.g00d.api.sysbase.modules.system.dict.content.model.vo;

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
 * 视图类-字典内容
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@SysFieldPermission(value = "SysDictContent", desc = "字典内容管理")
public class SysDictContentVO extends BaseVO implements ITreeNode<SysDictContentVO>, ISortable {

    // ======================================================
    // 业务字段

    /**
     * 父级id
     */
    @IgnoreField
    @JsonSerialize(using = ToStringSerializer.class)
    private Long parentId;

    /**
     * 字典内容名称
     */
    @FieldInfo("字典内容名称")
    private String name;

    /**
     * 字典内容值
     */
    @FieldInfo("字典内容值")
    private String value;

    /**
     * 字典内容编码
     */
    @FieldInfo("字典内容编码")
    private String code;

    /**
     * 字典内容样式
     */
    @FieldInfo("字典内容样式")
    private String style;

    /**
     * 显示顺序
     */
    @FieldInfo("显示顺序")
    private Integer sort;

    /**
     * 状态,0停用1启用
     */
    @FieldInfo("状态")
    private Integer status;

    /**
     * 是否默认
     */
    @FieldInfo("是否默认")
    private Integer defaultFlag;

    /**
     * 备注
     */
    @FieldInfo("备注")
    private String remark;

    // ======================================================
    // 关联字段

    /**
     * 字典标题编码
     */
    @IgnoreField
    private String dictCode;

    /**
     * 子级
     */
    @IgnoreField
    private List<SysDictContentVO> children;

    // ======================================================
    // 附加字段

    // ======================================================

}