package com.g00d.api.sysbase.modules.log.login.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.log.login.model.dto.LoginLogCreateDTO;
import com.g00d.api.sysbase.modules.log.login.model.dto.LoginLogUpdateDTO;
import com.g00d.api.sysbase.modules.log.login.model.vo.LoginLogVO;
import com.g00d.api.sysbase.modules.log.login.model.query.LoginLogQuery;
import com.g00d.api.sysbase.modules.log.login.service.ILoginLogService;

/**
 * 控制器类-登录日志
 */

@ApiController(value = "/log/login")
public class LoginLogController
    extends
    BaseController<LoginLogCreateDTO, LoginLogUpdateDTO, LoginLogVO, LoginLogQuery, ILoginLogService> {

}