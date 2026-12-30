package com.g00d.api.sysbase.modules.log.operate.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.log.operate.model.dto.OperateLogCreateDTO;
import com.g00d.api.sysbase.modules.log.operate.model.dto.OperateLogUpdateDTO;
import com.g00d.api.sysbase.modules.log.operate.model.entity.OperateLogEntity;
import com.g00d.api.sysbase.modules.log.operate.model.vo.OperateLogVO;
import com.g00d.api.sysbase.modules.log.operate.model.query.OperateLogQuery;
import com.g00d.api.sysbase.modules.log.operate.mapper.OperateLogMapper;
import com.g00d.api.sysbase.modules.log.operate.service.IOperateLogService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

/**
 * 服务实现类-操作日志
 */

@Service
@AllArgsConstructor
public class OperateLogServiceImpl extends
    BaseService<OperateLogCreateDTO, OperateLogUpdateDTO, OperateLogVO, OperateLogQuery, OperateLogEntity, OperateLogMapper>
    implements IOperateLogService {

}