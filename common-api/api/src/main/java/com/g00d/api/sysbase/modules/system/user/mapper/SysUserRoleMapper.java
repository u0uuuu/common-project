package com.g00d.api.sysbase.modules.system.user.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.g00d.api.sysbase.modules.system.user.model.entity.SysUserRoleEntity;
import org.apache.ibatis.annotations.Mapper;

/**
 * 用户-角色关联表
 */

@Mapper
public interface SysUserRoleMapper extends BaseMapper<SysUserRoleEntity> {
}
