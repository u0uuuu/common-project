package com.g00d.api.sysbase.modules.permission.function.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.permission.function.model.dto.FunctionPermissionCreateDTO;
import com.g00d.api.sysbase.modules.permission.function.model.dto.FunctionPermissionUpdateDTO;
import com.g00d.api.sysbase.modules.permission.function.model.vo.FunctionPermissionVO;
import com.g00d.api.sysbase.modules.permission.function.model.query.FunctionPermissionQO;

/**
 * 服务接口-功能权限
 */

public interface IFunctionPermissionService
        extends IBaseService<FunctionPermissionCreateDTO, FunctionPermissionUpdateDTO, FunctionPermissionVO, FunctionPermissionQO> {

}