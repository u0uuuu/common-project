package com.g00d.api.sysbase.modules.permission.module.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.permission.module.model.dto.SysModulePermissionCreateDTO;
import com.g00d.api.sysbase.modules.permission.module.model.dto.SysModulePermissionUpdateDTO;
import com.g00d.api.sysbase.modules.permission.module.model.entity.SysModulePermissionEntity;
import com.g00d.api.sysbase.modules.permission.module.model.vo.SysModulePermissionVO;
import com.g00d.api.sysbase.modules.permission.module.model.query.SysModulePermissionQO;
import com.g00d.api.sysbase.modules.permission.module.mapper.SysModulePermissionMapper;
import com.g00d.api.sysbase.modules.permission.module.service.ISysModulePermissionService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

/**
 * 服务实现类-模块权限
 */

@Service
@AllArgsConstructor
public class SysModulePermissionServiceImpl extends
        BaseService<SysModulePermissionCreateDTO, SysModulePermissionUpdateDTO, SysModulePermissionVO, SysModulePermissionQO, SysModulePermissionEntity, SysModulePermissionMapper>
        implements ISysModulePermissionService {

}