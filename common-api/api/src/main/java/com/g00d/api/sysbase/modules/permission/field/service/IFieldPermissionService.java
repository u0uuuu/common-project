package com.g00d.api.sysbase.modules.permission.field.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.permission.field.model.dto.FieldPermissionCreateDTO;
import com.g00d.api.sysbase.modules.permission.field.model.dto.FieldPermissionUpdateDTO;
import com.g00d.api.sysbase.modules.permission.field.model.vo.FieldPermissionVO;
import com.g00d.api.sysbase.modules.permission.field.model.query.FieldPermissionQO;

/**
 * 服务接口-字段权限
 */

public interface IFieldPermissionService
        extends IBaseService<FieldPermissionCreateDTO, FieldPermissionUpdateDTO, FieldPermissionVO, FieldPermissionQO> {

}