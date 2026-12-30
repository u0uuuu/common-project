package com.g00d.api.sysbase.modules.permission.field.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.permission.field.model.dto.FieldPermissionCreateDTO;
import com.g00d.api.sysbase.modules.permission.field.model.dto.FieldPermissionUpdateDTO;
import com.g00d.api.sysbase.modules.permission.field.model.entity.FieldPermissionEntity;
import com.g00d.api.sysbase.modules.permission.field.model.vo.FieldPermissionVO;
import com.g00d.api.sysbase.modules.permission.field.model.query.FieldPermissionQO;
import com.g00d.api.sysbase.modules.permission.field.mapper.FieldPermissionMapper;
import com.g00d.api.sysbase.modules.permission.field.service.IFieldPermissionService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

/**
 * 服务实现类-字段权限
 */

@Service
@AllArgsConstructor
public class FieldPermissionServiceImpl extends
        BaseService<FieldPermissionCreateDTO, FieldPermissionUpdateDTO, FieldPermissionVO, FieldPermissionQO, FieldPermissionEntity, FieldPermissionMapper>
        implements IFieldPermissionService {

}