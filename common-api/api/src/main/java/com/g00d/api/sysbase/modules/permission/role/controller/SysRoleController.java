package com.g00d.api.sysbase.modules.permission.role.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.common.model.vo.ApiResult;
import com.g00d.api.sysbase.modules.permission.role.model.dto.SysRoleCreateDTO;
import com.g00d.api.sysbase.modules.permission.role.model.dto.SysRoleDataScopeDTO;
import com.g00d.api.sysbase.modules.permission.role.model.dto.SysRolePermissionDTO;
import com.g00d.api.sysbase.modules.permission.role.model.dto.SysRoleUpdateDTO;
import com.g00d.api.sysbase.modules.permission.role.model.vo.SysRoleDataScopeVO;
import com.g00d.api.sysbase.modules.permission.role.model.vo.SysRolePermissionVO;
import com.g00d.api.sysbase.modules.permission.role.model.vo.SysRoleVO;
import com.g00d.api.sysbase.modules.permission.role.model.query.SysRoleQuery;
import com.g00d.api.sysbase.modules.permission.role.service.ISysRoleService;

/**
 * 控制器类-角色
 */

@ApiController(value = "/system/role")
public class SysRoleController
        extends BaseController<SysRoleCreateDTO, SysRoleUpdateDTO, SysRoleVO, SysRoleQuery, ISysRoleService> {

    /**
     * 查询权限
     */
    @PostMapping("/permission/query")
    public ApiResult<SysRolePermissionVO> queryPermission(Long roleId) {
        System.out.println("查询角色权限，角色ID：" + roleId);
        return ApiResult.success(service.queryPermissions(roleId));
    }

    /**
     * 分配权限
     */
    @PostMapping("/permission/assign")
    public ApiResult<?> assignPermission(@RequestBody SysRolePermissionDTO sysRolePermissionDTO) {
        service.assignPermission(sysRolePermissionDTO);
        return ApiResult.success();
    }

    /**
     * 查询数据范围
     */
    @PostMapping("/data-scope/query")
    public ApiResult<SysRoleDataScopeVO> queryDataScope(Long roleId) {
        return ApiResult.success(service.queryDataScope(roleId));
    }

    /**
     * 更新数据范围
     */
    @PostMapping("/data-scope/update")
    public ApiResult<?> updateDataScope(@RequestBody SysRoleDataScopeDTO sysRoleDataScopeDTO) {
        service.updateDataScope(sysRoleDataScopeDTO);
        return ApiResult.success();
    }

}