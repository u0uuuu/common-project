package com.g00d.api.sysbase.modules.permission.module.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.permission.module.model.dto.SysModulePermissionCreateDTO;
import com.g00d.api.sysbase.modules.permission.module.model.dto.SysModulePermissionUpdateDTO;
import com.g00d.api.sysbase.modules.permission.module.model.vo.SysModulePermissionVO;
import com.g00d.api.sysbase.modules.permission.module.model.query.SysModulePermissionQO;

/**
 * 服务接口-模块权限
 */

public interface ISysModulePermissionService
        extends IBaseService<SysModulePermissionCreateDTO, SysModulePermissionUpdateDTO, SysModulePermissionVO, SysModulePermissionQO> {

}