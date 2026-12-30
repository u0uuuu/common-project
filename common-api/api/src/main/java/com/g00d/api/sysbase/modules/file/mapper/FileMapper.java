package com.g00d.api.sysbase.modules.file.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.g00d.api.sysbase.modules.file.model.entity.FileEntity;
import org.apache.ibatis.annotations.Mapper;

/**
 * Mapper类-文件管理
 */
@Mapper
public interface FileMapper extends BaseMapper<FileEntity> {
}
