package com.g00d.api.sysbase.modules.log.operate.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.log.operate.model.dto.SysOperateLogCreateDTO;
import com.g00d.api.sysbase.modules.log.operate.model.dto.SysOperateLogUpdateDTO;
import com.g00d.api.sysbase.modules.log.operate.model.vo.SysOperateLogVO;
import com.g00d.api.sysbase.modules.log.operate.model.query.SysOperateLogQO;

/**
 * 服务接口-操作日志
 */

public interface ISysOperateLogService
        extends IBaseService<SysOperateLogCreateDTO, SysOperateLogUpdateDTO, SysOperateLogVO, SysOperateLogQO> {

}