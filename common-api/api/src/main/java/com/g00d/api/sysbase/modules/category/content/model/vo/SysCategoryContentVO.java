package com.g00d.api.sysbase.modules.category.content.model.vo;

import java.util.List;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.vo.ITreeNode;
import com.g00d.api.sysbase.modules.permission.field.annotation.IgnoreField;
import com.g00d.api.sysbase.common.model.vo.BaseVO;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldInfo;
import com.g00d.api.sysbase.modules.permission.field.annotation.SysFieldPermission;

import com.g00d.api.sysbase.common.model.vo.ISortable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 视图类-分类内容
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@SysFieldPermission(value = "SysCategoryContent", desc = "分类内容管理")
public class SysCategoryContentVO extends BaseVO implements ISortable, ITreeNode<SysCategoryContentVO> {

    /** 树形查询组装的直接下级，叶节点不返回空数组。 */
    @IgnoreField
    private List<SysCategoryContentVO> children;

    /** 所属分类标题编码 */
    @FieldInfo("所属分类标题编码")
    private String titleCode;

    /** 上级内容主键，0 表示顶级分类。 */
    @IgnoreField
    @JsonSerialize(using = ToStringSerializer.class)
    private Long parentId;

    /** 分类内容名称 */
    @FieldInfo("分类内容名称")
    private String name;

    /** 分类内容编码 */
    @FieldInfo("分类内容编码")
    private String code;

    /** 分类内容图标，可填写 Iconify 图标名称。 */
    @FieldInfo("图标")
    private String icon;

    /** 显示顺序 */
    @FieldInfo("显示顺序")
    private Integer sort;

    /** 状态（1 启用，0 停用） */
    @FieldInfo("状态（1 启用，0 停用）")
    private Integer status;

    /** 备注 */
    @FieldInfo("备注")
    private String remark;
}
