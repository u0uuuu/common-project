package com.g00d.api.sysbase.modules.log.login.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.g00d.api.sysbase.modules.log.login.model.entity.LoginLogEntity;
import org.apache.ibatis.annotations.Mapper;

/**
 * Mapper类-登录日志
 */
@Mapper
public interface LoginLogMapper extends BaseMapper<LoginLogEntity> {
}
