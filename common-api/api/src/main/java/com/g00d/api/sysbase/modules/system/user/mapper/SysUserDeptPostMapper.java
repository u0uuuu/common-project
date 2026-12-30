package com.g00d.api.sysbase.modules.system.user.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.g00d.api.sysbase.modules.system.user.model.entity.SysUserDeptPostEntity;
import org.apache.ibatis.annotations.Mapper;

/**
 * 用户-部门-岗位关联表
 */

@Mapper
public interface SysUserDeptPostMapper extends BaseMapper<SysUserDeptPostEntity> {
}