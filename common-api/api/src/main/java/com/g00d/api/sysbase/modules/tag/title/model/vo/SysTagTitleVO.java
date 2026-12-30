package com.g00d.api.sysbase.modules.tag.title.model.vo;

import com.g00d.api.sysbase.common.model.vo.BaseVO;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldInfo;
import com.g00d.api.sysbase.modules.permission.field.annotation.SysFieldPermission;

import com.g00d.api.sysbase.common.model.vo.ISortable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 视图类-标签标题
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@SysFieldPermission(value = "SysTagTitle", desc = "标签标题管理")
public class SysTagTitleVO extends BaseVO implements ISortable {

    /** 标签标题名称 */
    @FieldInfo("标签标题名称")
    private String name;

    /** 标签标题编码 */
    @FieldInfo("标签标题编码")
    private String code;

    /** 标签标题图标，可填写 Iconify 图标名称。 */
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
