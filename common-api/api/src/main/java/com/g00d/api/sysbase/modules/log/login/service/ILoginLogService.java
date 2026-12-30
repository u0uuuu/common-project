package com.g00d.api.sysbase.modules.log.login.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.log.login.model.dto.LoginLogCreateDTO;
import com.g00d.api.sysbase.modules.log.login.model.dto.LoginLogUpdateDTO;
import com.g00d.api.sysbase.modules.log.login.model.vo.LoginLogVO;
import com.g00d.api.sysbase.modules.log.login.model.query.LoginLogQuery;

/**
 * 服务接口-登录日志
 */

public interface ILoginLogService
    extends IBaseService<LoginLogCreateDTO, LoginLogUpdateDTO, LoginLogVO, LoginLogQuery> {

}