package com.g00d.api.sysbase.modules.file.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.g00d.api.sysbase.modules.file.model.entity.SysFileEntity;
import org.apache.ibatis.annotations.Mapper;

/**
 * Mapper类-文件管理
 */
@Mapper
public interface SysFileMapper extends BaseMapper<SysFileEntity> {
}
