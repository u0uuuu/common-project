package com.g00d.api.sysbase.modules.permission.function.controller;

import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.common.model.vo.ApiResult;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldPermissionScanner;
import com.g00d.api.sysbase.modules.permission.function.model.dto.FunctionPermissionCreateDTO;
import com.g00d.api.sysbase.modules.permission.function.model.dto.FunctionPermissionUpdateDTO;
import com.g00d.api.sysbase.modules.permission.function.model.vo.FunctionPermissionVO;
import com.g00d.api.sysbase.modules.permission.function.model.query.FunctionPermissionQO;
import com.g00d.api.sysbase.modules.permission.function.service.IFunctionPermissionService;

/**
 * 控制器类-功能权限
 */

@ApiController(value = "/permission/function")
public class FunctionPermissionController
                extends
                BaseController<FunctionPermissionCreateDTO, FunctionPermissionUpdateDTO, FunctionPermissionVO, FunctionPermissionQO, IFunctionPermissionService> {

        /**
         * 获取模块名称映射表
         */
        @GetMapping("/map")
        public ApiResult<Map<String, String>> getModuleMap() {
                return ApiResult.success(FieldPermissionScanner.moduleMap);
        }

}