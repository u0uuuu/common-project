package com.g00d.api.sysbase.modules.log.operate.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.log.operate.model.dto.OperateLogCreateDTO;
import com.g00d.api.sysbase.modules.log.operate.model.dto.OperateLogUpdateDTO;
import com.g00d.api.sysbase.modules.log.operate.model.vo.OperateLogVO;
import com.g00d.api.sysbase.modules.log.operate.model.query.OperateLogQuery;
import com.g00d.api.sysbase.modules.log.operate.service.IOperateLogService;

/**
 * 控制器类-操作日志
 */

@ApiController(value = "/log/operate")
public class OperateLogController
                extends
                BaseController<OperateLogCreateDTO, OperateLogUpdateDTO, OperateLogVO, OperateLogQuery, IOperateLogService> {

}