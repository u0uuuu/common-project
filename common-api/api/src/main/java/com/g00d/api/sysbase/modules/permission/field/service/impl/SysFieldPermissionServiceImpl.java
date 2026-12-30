package com.g00d.api.sysbase.modules.permission.field.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.permission.field.model.dto.SysFieldPermissionCreateDTO;
import com.g00d.api.sysbase.modules.permission.field.model.dto.SysFieldPermissionUpdateDTO;
import com.g00d.api.sysbase.modules.permission.field.model.entity.SysFieldPermissionEntity;
import com.g00d.api.sysbase.modules.permission.field.model.vo.SysFieldPermissionVO;
import com.g00d.api.sysbase.modules.permission.field.model.query.SysFieldPermissionQO;
import com.g00d.api.sysbase.modules.permission.field.mapper.SysFieldPermissionMapper;
import com.g00d.api.sysbase.modules.permission.field.service.ISysFieldPermissionService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

/**
 * 服务实现类-字段权限
 */

@Service
@AllArgsConstructor
public class SysFieldPermissionServiceImpl extends
        BaseService<SysFieldPermissionCreateDTO, SysFieldPermissionUpdateDTO, SysFieldPermissionVO, SysFieldPermissionQO, SysFieldPermissionEntity, SysFieldPermissionMapper>
        implements ISysFieldPermissionService {

}