package com.g00d.api.sysbase.modules.monitor.onlineuser.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.monitor.onlineuser.model.dto.SysOnlineUserCreateDTO;
import com.g00d.api.sysbase.modules.monitor.onlineuser.model.dto.SysOnlineUserUpdateDTO;
import com.g00d.api.sysbase.modules.monitor.onlineuser.model.vo.SysOnlineUserVO;
import com.g00d.api.sysbase.modules.monitor.onlineuser.model.query.SysOnlineUserQO;

/**
 * 服务接口-在线用户
 */

public interface ISysOnlineUserService
        extends IBaseService<SysOnlineUserCreateDTO, SysOnlineUserUpdateDTO, SysOnlineUserVO, SysOnlineUserQO> {

}