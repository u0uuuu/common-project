package com.g00d.api.sysbase.modules.log.login.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.log.login.model.dto.SysLoginLogCreateDTO;
import com.g00d.api.sysbase.modules.log.login.model.dto.SysLoginLogUpdateDTO;
import com.g00d.api.sysbase.modules.log.login.model.vo.SysLoginLogVO;
import com.g00d.api.sysbase.modules.log.login.model.query.SysLoginLogQO;

/**
 * 服务接口-登录日志
 */

public interface ISysLoginLogService extends IBaseService<SysLoginLogCreateDTO, SysLoginLogUpdateDTO, SysLoginLogVO, SysLoginLogQO> {

}