package com.g00d.api.sysbase.modules.permission.role.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.permission.role.model.dto.RoleCreateDTO;
import com.g00d.api.sysbase.modules.permission.role.model.dto.RoleDataScopeDTO;
import com.g00d.api.sysbase.modules.permission.role.model.dto.RolePermissionDTO;
import com.g00d.api.sysbase.modules.permission.role.model.dto.RoleUpdateDTO;
import com.g00d.api.sysbase.modules.permission.role.model.vo.RoleDataScopeVO;
import com.g00d.api.sysbase.modules.permission.role.model.vo.RolePermissionVO;
import com.g00d.api.sysbase.modules.permission.role.model.vo.RoleVO;
import com.g00d.api.sysbase.modules.permission.role.model.query.RoleQuery;

/**
 * 服务接口-角色
 */

public interface IRoleService extends IBaseService<RoleCreateDTO, RoleUpdateDTO, RoleVO, RoleQuery> {

  /**
   * 查询角色权限
   */
  RolePermissionVO queryPermissions(Long roleId);

  /**
   * 分配角色权限
   */
  void assignPermission(RolePermissionDTO rolePermissionDTO);

  /**
   * 查询角色数据范围
   */
  RoleDataScopeVO queryDataScope(Long roleId);

  /**
   * 更新角色数据范围
   */
  void updateDataScope(RoleDataScopeDTO roleDataScopeDTO);

}