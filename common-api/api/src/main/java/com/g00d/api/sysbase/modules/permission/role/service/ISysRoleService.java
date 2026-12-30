package com.g00d.api.sysbase.modules.permission.role.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.permission.role.model.dto.SysRoleCreateDTO;
import com.g00d.api.sysbase.modules.permission.role.model.dto.SysRoleDataScopeDTO;
import com.g00d.api.sysbase.modules.permission.role.model.dto.SysRolePermissionDTO;
import com.g00d.api.sysbase.modules.permission.role.model.dto.SysRoleUpdateDTO;
import com.g00d.api.sysbase.modules.permission.role.model.vo.SysRoleDataScopeVO;
import com.g00d.api.sysbase.modules.permission.role.model.vo.SysRolePermissionVO;
import com.g00d.api.sysbase.modules.permission.role.model.vo.SysRoleVO;
import com.g00d.api.sysbase.modules.permission.role.model.query.SysRoleQuery;

/**
 * 服务接口-角色
 */

public interface ISysRoleService extends IBaseService<SysRoleCreateDTO, SysRoleUpdateDTO, SysRoleVO, SysRoleQuery> {

  /**
   * 查询角色权限
   */
  SysRolePermissionVO queryPermissions(Long roleId);

  /**
   * 分配角色权限
   */
  void assignPermission(SysRolePermissionDTO sysRolePermissionDTO);

  /**
   * 查询角色数据范围
   */
  SysRoleDataScopeVO queryDataScope(Long roleId);

  /**
   * 更新角色数据范围
   */
  void updateDataScope(SysRoleDataScopeDTO sysRoleDataScopeDTO);

}