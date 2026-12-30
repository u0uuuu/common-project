package com.g00d.api.sysbase.modules.permission.field.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.permission.field.model.dto.SysFieldPermissionCreateDTO;
import com.g00d.api.sysbase.modules.permission.field.model.dto.SysFieldPermissionUpdateDTO;
import com.g00d.api.sysbase.modules.permission.field.model.vo.SysFieldPermissionVO;
import com.g00d.api.sysbase.modules.permission.field.model.query.SysFieldPermissionQO;

/**
 * 服务接口-字段权限
 */

public interface ISysFieldPermissionService
        extends IBaseService<SysFieldPermissionCreateDTO, SysFieldPermissionUpdateDTO, SysFieldPermissionVO, SysFieldPermissionQO> {

}