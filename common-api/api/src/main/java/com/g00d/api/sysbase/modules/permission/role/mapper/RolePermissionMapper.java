package com.g00d.api.sysbase.modules.permission.role.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.g00d.api.sysbase.modules.permission.role.model.entity.RolePermissionEntity;

import org.apache.ibatis.annotations.Mapper;

/**
 * Mapper类-角色权限
 */
@Mapper
public interface RolePermissionMapper extends BaseMapper<RolePermissionEntity> {
}