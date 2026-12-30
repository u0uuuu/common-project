package com.g00d.api.sysbase.modules.monitor.online.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.monitor.online.model.dto.SysOnlineUserCreateDTO;
import com.g00d.api.sysbase.modules.monitor.online.model.dto.SysOnlineUserUpdateDTO;
import com.g00d.api.sysbase.modules.monitor.online.model.query.SysOnlineUserQO;
import com.g00d.api.sysbase.modules.monitor.online.model.vo.SysOnlineUserVO;
import com.g00d.api.sysbase.modules.monitor.online.service.ISysOnlineUserService;

/**
 * 控制器类-在线用户
 */

@ApiController(value = "/monitor/online-user")
public class SysOnlineUserController
                extends
                BaseController<SysOnlineUserCreateDTO, SysOnlineUserUpdateDTO, SysOnlineUserVO, SysOnlineUserQO, ISysOnlineUserService> {

}