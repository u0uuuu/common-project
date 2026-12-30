package com.g00d.api.sysbase.modules.log.login.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.log.login.model.dto.SysLoginLogCreateDTO;
import com.g00d.api.sysbase.modules.log.login.model.dto.SysLoginLogUpdateDTO;
import com.g00d.api.sysbase.modules.log.login.model.entity.SysLoginLogEntity;
import com.g00d.api.sysbase.modules.log.login.model.vo.SysLoginLogVO;
import com.g00d.api.sysbase.modules.log.login.model.query.SysLoginLogQO;
import com.g00d.api.sysbase.modules.log.login.mapper.SysLoginLogMapper;
import com.g00d.api.sysbase.modules.log.login.service.ISysLoginLogService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

/**
 * 服务实现类-登录日志
 */

@Service
@AllArgsConstructor
public class SysLoginLogServiceImpl extends
                BaseService<SysLoginLogCreateDTO, SysLoginLogUpdateDTO, SysLoginLogVO, SysLoginLogQO, SysLoginLogEntity, SysLoginLogMapper>
                implements ISysLoginLogService {

}