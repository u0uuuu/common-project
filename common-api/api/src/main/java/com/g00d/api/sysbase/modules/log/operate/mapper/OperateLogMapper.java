package com.g00d.api.sysbase.modules.log.operate.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.g00d.api.sysbase.modules.log.operate.model.entity.OperateLogEntity;
import org.apache.ibatis.annotations.Mapper;

/**
 * Mapper类-操作日志
 */
@Mapper
public interface OperateLogMapper extends BaseMapper<OperateLogEntity> {
}
