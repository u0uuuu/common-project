package com.g00d.api.sysbase.modules.permission.role.model.dto;

import java.util.List;
import lombok.Data;

/**
 * 角色数据范围配置
 */
@Data
public class SysRoleDataScopeDTO {

    /**
     * 角色id
     */
    private Long roleId;

    /**
     * 数据范围
     */
    private String dataScope;

    /**
     * 部门id列表
     */
    private List<Long> deptIds;

}
