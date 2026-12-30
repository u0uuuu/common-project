package com.g00d.api.sysbase.modules.permission.function.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.permission.function.model.dto.FunctionPermissionCreateDTO;
import com.g00d.api.sysbase.modules.permission.function.model.dto.FunctionPermissionUpdateDTO;
import com.g00d.api.sysbase.modules.permission.function.model.entity.FunctionPermissionEntity;
import com.g00d.api.sysbase.modules.permission.function.model.vo.FunctionPermissionVO;
import com.g00d.api.sysbase.modules.permission.function.model.query.FunctionPermissionQO;
import com.g00d.api.sysbase.modules.permission.function.mapper.FunctionPermissionMapper;
import com.g00d.api.sysbase.modules.permission.function.service.IFunctionPermissionService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

/**
 * 服务实现类-功能权限
 */

@Service
@AllArgsConstructor
public class FunctionPermissionServiceImpl extends
        BaseService<FunctionPermissionCreateDTO, FunctionPermissionUpdateDTO, FunctionPermissionVO, FunctionPermissionQO, FunctionPermissionEntity, FunctionPermissionMapper>
        implements IFunctionPermissionService {

}