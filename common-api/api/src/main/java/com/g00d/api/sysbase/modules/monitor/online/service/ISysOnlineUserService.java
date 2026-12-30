package com.g00d.api.sysbase.modules.monitor.online.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.monitor.online.model.dto.SysOnlineUserCreateDTO;
import com.g00d.api.sysbase.modules.monitor.online.model.dto.SysOnlineUserUpdateDTO;
import com.g00d.api.sysbase.modules.monitor.online.model.query.SysOnlineUserQO;
import com.g00d.api.sysbase.modules.monitor.online.model.vo.SysOnlineUserVO;

/**
 * 服务接口-在线用户
 */

public interface ISysOnlineUserService
                extends IBaseService<SysOnlineUserCreateDTO, SysOnlineUserUpdateDTO, SysOnlineUserVO, SysOnlineUserQO> {

}