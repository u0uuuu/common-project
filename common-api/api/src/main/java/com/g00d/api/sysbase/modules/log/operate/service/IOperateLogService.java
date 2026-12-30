package com.g00d.api.sysbase.modules.log.operate.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.log.operate.model.dto.OperateLogCreateDTO;
import com.g00d.api.sysbase.modules.log.operate.model.dto.OperateLogUpdateDTO;
import com.g00d.api.sysbase.modules.log.operate.model.vo.OperateLogVO;
import com.g00d.api.sysbase.modules.log.operate.model.query.OperateLogQuery;

/**
 * 服务接口-操作日志
 */

public interface IOperateLogService
                extends IBaseService<OperateLogCreateDTO, OperateLogUpdateDTO, OperateLogVO, OperateLogQuery> {

}