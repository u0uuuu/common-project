package com.g00d.api.sysbase.modules.system.user.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.system.user.model.dto.SysUserCreateDTO;
import com.g00d.api.sysbase.modules.system.user.model.dto.SysUserUpdateDTO;
import com.g00d.api.sysbase.modules.system.user.model.vo.SysUserVO;
import com.g00d.api.sysbase.modules.system.user.model.query.SysUserQO;

/**
 * 服务接口-用户
 */

public interface ISysUserService extends IBaseService<SysUserCreateDTO, SysUserUpdateDTO, SysUserVO, SysUserQO> {

}