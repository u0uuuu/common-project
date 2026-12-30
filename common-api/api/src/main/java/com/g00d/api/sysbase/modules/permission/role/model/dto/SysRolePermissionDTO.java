package com.g00d.api.sysbase.modules.permission.role.model.dto;

import java.util.List;
import lombok.Data;

/**
 * 角色权限配置
 */
@Data
public class SysRolePermissionDTO {

    /**
     * 角色id
     */
    private Long roleId;

    /**
     * 权限id列表
     */
    private List<Long> permissionIds;

}
