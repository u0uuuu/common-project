package com.g00d.api.sysbase.modules.permission.role.model.query;

import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-角色
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class SysRoleQuery extends BaseQuery {

    // ======================================================
    // 业务字段

    /**
     * 父级id
     */
    @JsonSerialize(using = ToStringSerializer.class)
    private Long parentId;

    /**
     * 角色名称
     */
    private String name;

    /**
     * 角色编码
     */
    private String code;

    /**
     * 角色类型
     */
    private String type;

    /**
     * 显示顺序
     */
    private Integer sort;

    /**
     * 数据范围
     */
    private String dataScope;

    /**
     * 状态
     */
    private Integer status;

    /**
     * 备注
     */
    private String remark;

    // ======================================================
    // 关联字段

    // ======================================================
    // 附加字段

    // ======================================================

}
