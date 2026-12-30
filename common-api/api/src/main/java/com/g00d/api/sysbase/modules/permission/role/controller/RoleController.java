package com.g00d.api.sysbase.modules.permission.role.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.common.model.vo.ApiResult;
import com.g00d.api.sysbase.modules.permission.role.model.dto.RoleCreateDTO;
import com.g00d.api.sysbase.modules.permission.role.model.dto.RoleDataScopeDTO;
import com.g00d.api.sysbase.modules.permission.role.model.dto.RolePermissionDTO;
import com.g00d.api.sysbase.modules.permission.role.model.dto.RoleUpdateDTO;
import com.g00d.api.sysbase.modules.permission.role.model.vo.RoleDataScopeVO;
import com.g00d.api.sysbase.modules.permission.role.model.vo.RolePermissionVO;
import com.g00d.api.sysbase.modules.permission.role.model.vo.RoleVO;
import com.g00d.api.sysbase.modules.permission.role.model.query.RoleQuery;
import com.g00d.api.sysbase.modules.permission.role.service.IRoleService;

/**
 * 控制器类-角色
 */

@ApiController(value = "/permission/role")
public class RoleController
        extends BaseController<RoleCreateDTO, RoleUpdateDTO, RoleVO, RoleQuery, IRoleService> {

    /**
     * 查询权限
     */
    @PostMapping("/permission/query")
    public ApiResult<RolePermissionVO> queryPermission(Long roleId) {
        System.out.println("查询角色权限，角色ID：" + roleId);
        return ApiResult.success(service.queryPermissions(roleId));
    }

    /**
     * 分配权限
     */
    @PostMapping("/permission/assign")
    public ApiResult<?> assignPermission(@RequestBody RolePermissionDTO rolePermissionDTO) {
        service.assignPermission(rolePermissionDTO);
        return ApiResult.success();
    }

    /**
     * 查询数据范围
     */
    @PostMapping("/data-scope/query")
    public ApiResult<RoleDataScopeVO> queryDataScope(Long roleId) {
        return ApiResult.success(service.queryDataScope(roleId));
    }

    /**
     * 更新数据范围
     */
    @PostMapping("/data-scope/update")
    public ApiResult<?> updateDataScope(@RequestBody RoleDataScopeDTO roleDataScopeDTO) {
        service.updateDataScope(roleDataScopeDTO);
        return ApiResult.success();
    }

}