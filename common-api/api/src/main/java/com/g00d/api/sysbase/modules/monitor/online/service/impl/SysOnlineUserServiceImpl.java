package com.g00d.api.sysbase.modules.monitor.online.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.monitor.online.mapper.SysOnlineUserMapper;
import com.g00d.api.sysbase.modules.monitor.online.model.dto.SysOnlineUserCreateDTO;
import com.g00d.api.sysbase.modules.monitor.online.model.dto.SysOnlineUserUpdateDTO;
import com.g00d.api.sysbase.modules.monitor.online.model.entity.SysOnlineUserEntity;
import com.g00d.api.sysbase.modules.monitor.online.model.query.SysOnlineUserQO;
import com.g00d.api.sysbase.modules.monitor.online.model.vo.SysOnlineUserVO;
import com.g00d.api.sysbase.modules.monitor.online.service.ISysOnlineUserService;

import org.springframework.stereotype.Service;

/**
 * 服务实现类-在线用户
 */

@Service
public class SysOnlineUserServiceImpl extends
    BaseService<SysOnlineUserCreateDTO, SysOnlineUserUpdateDTO, SysOnlineUserVO, SysOnlineUserQO, SysOnlineUserEntity, SysOnlineUserMapper>
    implements ISysOnlineUserService {

}