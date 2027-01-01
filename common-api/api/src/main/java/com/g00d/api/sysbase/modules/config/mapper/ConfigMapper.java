package com.g00d.api.sysbase.modules.config.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.g00d.api.sysbase.modules.config.model.entity.ConfigEntity;
import org.apache.ibatis.annotations.Mapper;

/**
 * Mapper类-配置
 */
@Mapper
public interface ConfigMapper extends BaseMapper<ConfigEntity> {
}
