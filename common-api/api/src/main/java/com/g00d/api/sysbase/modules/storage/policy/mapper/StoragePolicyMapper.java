package com.g00d.api.sysbase.modules.storage.policy.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.g00d.api.sysbase.modules.storage.policy.model.entity.StoragePolicyEntity;
import org.apache.ibatis.annotations.Mapper;

/**
 * Mapper类-存储策略
 */
@Mapper
public interface StoragePolicyMapper extends BaseMapper<StoragePolicyEntity> {
}
