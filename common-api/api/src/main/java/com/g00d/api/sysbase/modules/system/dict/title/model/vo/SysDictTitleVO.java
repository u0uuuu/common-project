package com.g00d.api.sysbase.modules.system.dict.title.model.vo;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import com.g00d.api.sysbase.common.model.vo.BaseVO;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldInfo;
import com.g00d.api.sysbase.modules.permission.field.annotation.SysFieldPermission;
import com.g00d.api.sysbase.modules.system.dict.title.model.entity.SysDictTitleEntity;

import io.github.linpeilie.annotations.AutoMapper;

/**
 * 视图类-字典标题
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysDictTitleEntity.class)
@SysFieldPermission(value = "SysDictTitle", desc = "字典标题管理")
public class SysDictTitleVO extends BaseVO {

    // ======================================================
    // 业务字段

    /**
     * 字典标题名称
     */
    @FieldInfo("字典标题名称")
    private String name;

    /**
     * 字典标题编码
     */
    @FieldInfo("字典标题编码")
    private String code;

    /**
     * 字典标题类型
     */
    @FieldInfo("字典标题类型")
    private String type;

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
     * 字典标题描述
     */
    @FieldInfo("字典标题描述")
    private String description;

    /**
     * 备注
     */
    @FieldInfo("备注")
    private String remark;

    // ======================================================
    // 附加字段

    // ======================================================

}
