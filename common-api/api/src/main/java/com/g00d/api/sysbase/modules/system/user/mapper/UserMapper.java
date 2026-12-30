package com.g00d.api.sysbase.modules.system.user.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.g00d.api.sysbase.modules.system.user.model.entity.UserEntity;
import org.apache.ibatis.annotations.Mapper;

/**
 * Mapper类-用户
 */
@Mapper
public interface UserMapper extends BaseMapper<UserEntity> {
}
