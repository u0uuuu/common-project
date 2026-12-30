package com.g00d.api.sysbase.modules.system.post.model.vo;

import com.g00d.api.sysbase.common.model.vo.BaseVO;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldInfo;
import com.g00d.api.sysbase.modules.permission.field.annotation.SysFieldPermission;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 视图类-岗位
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@SysFieldPermission(value = "SysPost", desc = "岗位管理")
public class SysPostVO extends BaseVO {

    // ======================================================
    // 业务字段

    /**
     * 岗位名称
     */
    @FieldInfo("岗位名称")
    private String name;

    /**
     * 岗位编码
     */
    @FieldInfo("岗位编码")
    private String code;

    /**
     * 岗位类型
     */
    @FieldInfo("岗位类型")
    private String type;

    /**
     * 显示顺序
     */
    @FieldInfo("显示顺序")
    private Integer sort;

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

    // ======================================================

}
