package com.g00d.api.sysbase.modules.storage.provider.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.g00d.api.sysbase.modules.storage.provider.model.entity.StorageProviderEntity;
import org.apache.ibatis.annotations.Mapper;

/**
 * Mapper类-存储位置
 */
@Mapper
public interface StorageProviderMapper extends BaseMapper<StorageProviderEntity> {
}
