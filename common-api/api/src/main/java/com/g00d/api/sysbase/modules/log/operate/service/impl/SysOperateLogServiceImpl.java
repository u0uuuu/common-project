package com.g00d.api.sysbase.modules.log.operate.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.log.operate.model.dto.SysOperateLogCreateDTO;
import com.g00d.api.sysbase.modules.log.operate.model.dto.SysOperateLogUpdateDTO;
import com.g00d.api.sysbase.modules.log.operate.model.entity.SysOperateLogEntity;
import com.g00d.api.sysbase.modules.log.operate.model.vo.SysOperateLogVO;
import com.g00d.api.sysbase.modules.log.operate.model.query.SysOperateLogQO;
import com.g00d.api.sysbase.modules.log.operate.mapper.SysOperateLogMapper;
import com.g00d.api.sysbase.modules.log.operate.service.ISysOperateLogService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

/**
 * 服务实现类-操作日志
 */

@Service
@AllArgsConstructor
public class SysOperateLogServiceImpl extends
                BaseService<SysOperateLogCreateDTO, SysOperateLogUpdateDTO, SysOperateLogVO, SysOperateLogQO, SysOperateLogEntity, SysOperateLogMapper>
                implements ISysOperateLogService {

}