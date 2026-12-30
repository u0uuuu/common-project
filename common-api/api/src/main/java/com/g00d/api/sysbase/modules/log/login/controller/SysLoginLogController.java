package com.g00d.api.sysbase.modules.log.login.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.log.login.model.dto.SysLoginLogCreateDTO;
import com.g00d.api.sysbase.modules.log.login.model.dto.SysLoginLogUpdateDTO;
import com.g00d.api.sysbase.modules.log.login.model.vo.SysLoginLogVO;
import com.g00d.api.sysbase.modules.log.login.model.query.SysLoginLogQO;
import com.g00d.api.sysbase.modules.log.login.service.ISysLoginLogService;

/**
 * 控制器类-登录日志
 */

@ApiController(value = "/log/login")
public class SysLoginLogController
                extends
                BaseController<SysLoginLogCreateDTO, SysLoginLogUpdateDTO, SysLoginLogVO, SysLoginLogQO, ISysLoginLogService> {

}