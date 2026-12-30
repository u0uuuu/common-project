package com.g00d.api.sysbase.modules.tag.content.model.vo;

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
 * 视图类-标签内容
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@SysFieldPermission(value = "SysTagContent", desc = "标签内容管理")
public class SysTagContentVO extends BaseVO implements ISortable, ITreeNode<SysTagContentVO> {

    /** 树形查询组装的直接下级，叶节点不返回空数组。 */
    @IgnoreField
    private List<SysTagContentVO> children;

    /** 所属标签标题编码 */
    @FieldInfo("所属标签标题编码")
    private String titleCode;

    /** 上级内容主键，0 表示顶级标签。 */
    @IgnoreField
    @JsonSerialize(using = ToStringSerializer.class)
    private Long parentId;

    /** 标签内容名称 */
    @FieldInfo("标签内容名称")
    private String name;

    /** 标签内容编码 */
    @FieldInfo("标签内容编码")
    private String code;

    /** 标签内容图标，可填写 Iconify 图标名称。 */
    @FieldInfo("图标")
    private String icon;

    /** 标签颜色，使用六位十六进制 RGB 值。 */
    @FieldInfo("标签颜色")
    private String color;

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
