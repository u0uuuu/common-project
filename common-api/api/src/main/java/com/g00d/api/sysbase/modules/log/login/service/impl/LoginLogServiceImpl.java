package com.g00d.api.sysbase.modules.log.login.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.log.login.model.dto.LoginLogCreateDTO;
import com.g00d.api.sysbase.modules.log.login.model.dto.LoginLogUpdateDTO;
import com.g00d.api.sysbase.modules.log.login.model.entity.LoginLogEntity;
import com.g00d.api.sysbase.modules.log.login.model.vo.LoginLogVO;
import com.g00d.api.sysbase.modules.log.login.model.query.LoginLogQuery;
import com.g00d.api.sysbase.modules.log.login.mapper.LoginLogMapper;
import com.g00d.api.sysbase.modules.log.login.service.ILoginLogService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

/**
 * 服务实现类-登录日志
 */

@Service
@AllArgsConstructor
public class LoginLogServiceImpl extends
    BaseService<LoginLogCreateDTO, LoginLogUpdateDTO, LoginLogVO, LoginLogQuery, LoginLogEntity, LoginLogMapper>
    implements ILoginLogService {

}