package com.g00d.api.sysbase.modules.permission.module.controller;

import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.common.model.vo.ApiResult;
import com.g00d.api.sysbase.modules.permission.field.annotation.SysFieldPermissionScanner;
import com.g00d.api.sysbase.modules.permission.module.model.dto.SysModulePermissionCreateDTO;
import com.g00d.api.sysbase.modules.permission.module.model.dto.SysModulePermissionUpdateDTO;
import com.g00d.api.sysbase.modules.permission.module.model.vo.SysModulePermissionVO;
import com.g00d.api.sysbase.modules.permission.module.model.query.SysModulePermissionQO;
import com.g00d.api.sysbase.modules.permission.module.service.ISysModulePermissionService;

/**
 * 控制器类-模块权限
 */

@ApiController(value = "/permission/module")
public class SysModulePermissionController
                extends
                BaseController<SysModulePermissionCreateDTO, SysModulePermissionUpdateDTO, SysModulePermissionVO, SysModulePermissionQO, ISysModulePermissionService> {

        /**
         * 获取模块名称映射表
         */
        @GetMapping("/map")
        public ApiResult<Map<String, String>> getModuleMap() {
                return ApiResult.success(SysFieldPermissionScanner.moduleMap);
        }

}