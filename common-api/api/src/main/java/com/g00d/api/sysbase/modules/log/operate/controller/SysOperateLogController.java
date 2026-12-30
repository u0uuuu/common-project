package com.g00d.api.sysbase.modules.log.operate.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.log.operate.model.dto.SysOperateLogCreateDTO;
import com.g00d.api.sysbase.modules.log.operate.model.dto.SysOperateLogUpdateDTO;
import com.g00d.api.sysbase.modules.log.operate.model.vo.SysOperateLogVO;
import com.g00d.api.sysbase.modules.log.operate.model.query.SysOperateLogQO;
import com.g00d.api.sysbase.modules.log.operate.service.ISysOperateLogService;

/**
 * 控制器类-操作日志
 */

@ApiController(value = "/log/operate")
public class SysOperateLogController
        extends
        BaseController<SysOperateLogCreateDTO, SysOperateLogUpdateDTO, SysOperateLogVO, SysOperateLogQO, ISysOperateLogService> {

}