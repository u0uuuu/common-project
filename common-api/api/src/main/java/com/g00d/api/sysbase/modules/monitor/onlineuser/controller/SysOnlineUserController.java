package com.g00d.api.sysbase.modules.monitor.onlineuser.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.monitor.onlineuser.model.dto.SysOnlineUserCreateDTO;
import com.g00d.api.sysbase.modules.monitor.onlineuser.model.dto.SysOnlineUserUpdateDTO;
import com.g00d.api.sysbase.modules.monitor.onlineuser.model.vo.SysOnlineUserVO;
import com.g00d.api.sysbase.modules.monitor.onlineuser.model.query.SysOnlineUserQO;
import com.g00d.api.sysbase.modules.monitor.onlineuser.service.ISysOnlineUserService;

/**
 * 控制器类-在线用户
 */

@ApiController(value = "/monitor/online-user")
public class SysOnlineUserController
        extends
        BaseController<SysOnlineUserCreateDTO, SysOnlineUserUpdateDTO, SysOnlineUserVO, SysOnlineUserQO, ISysOnlineUserService> {

}