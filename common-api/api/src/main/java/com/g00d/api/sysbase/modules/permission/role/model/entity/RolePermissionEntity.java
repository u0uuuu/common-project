package com.g00d.api.sysbase.modules.permission.role.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.g00d.api.sysbase.common.model.entity.BaseEntity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@TableName("sysbase_permission_role_permission")
public class RolePermissionEntity extends BaseEntity {

    /**
     * 角色id
     */
    private Long roleId;

    /**
     * 权限id
     */
    private Long permissionId;

}
