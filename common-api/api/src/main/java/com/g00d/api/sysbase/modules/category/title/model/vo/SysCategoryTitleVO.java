package com.g00d.api.sysbase.modules.category.title.model.vo;

import com.g00d.api.sysbase.common.model.vo.BaseVO;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldInfo;
import com.g00d.api.sysbase.modules.permission.field.annotation.SysFieldPermission;

import com.g00d.api.sysbase.common.model.vo.ISortable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 视图类-分类标题
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@SysFieldPermission(value = "SysCategoryTitle", desc = "分类标题管理")
public class SysCategoryTitleVO extends BaseVO implements ISortable {

    /** 分类标题名称 */
    @FieldInfo("分类标题名称")
    private String name;

    /** 分类标题编码 */
    @FieldInfo("分类标题编码")
    private String code;

    /** 分类标题图标，可填写 Iconify 图标名称。 */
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
