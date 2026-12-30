package com.g00d.api.sysbase.modules.monitor.onlineuser.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.monitor.onlineuser.model.dto.SysOnlineUserCreateDTO;
import com.g00d.api.sysbase.modules.monitor.onlineuser.model.dto.SysOnlineUserUpdateDTO;
import com.g00d.api.sysbase.modules.monitor.onlineuser.model.entity.SysOnlineUserEntity;
import com.g00d.api.sysbase.modules.monitor.onlineuser.model.vo.SysOnlineUserVO;
import com.g00d.api.sysbase.modules.monitor.onlineuser.model.query.SysOnlineUserQO;
import com.g00d.api.sysbase.modules.monitor.onlineuser.mapper.SysOnlineUserMapper;
import com.g00d.api.sysbase.modules.monitor.onlineuser.service.ISysOnlineUserService;
import org.springframework.stereotype.Service;

/**
 * 服务实现类-在线用户
 */

@Service
public class SysOnlineUserServiceImpl extends
                BaseService<SysOnlineUserCreateDTO, SysOnlineUserUpdateDTO, SysOnlineUserVO, SysOnlineUserQO, SysOnlineUserEntity, SysOnlineUserMapper>
                implements ISysOnlineUserService {

}