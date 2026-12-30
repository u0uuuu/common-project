package com.g00d.api.sysbase.modules.system.user.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.system.user.model.dto.UserCreateDTO;
import com.g00d.api.sysbase.modules.system.user.model.dto.UserUpdateDTO;
import com.g00d.api.sysbase.modules.system.user.model.vo.UserVO;
import com.g00d.api.sysbase.modules.system.user.model.query.UserQO;

/**
 * 服务接口-用户
 */

public interface IUserService extends IBaseService<UserCreateDTO, UserUpdateDTO, UserVO, UserQO> {

}