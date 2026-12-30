package com.g00d.api.sysbase.modules.permission.field.controller;

import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.common.model.vo.ApiResult;
import com.g00d.api.sysbase.modules.permission.field.annotation.SysFieldPermissionScanner;
import com.g00d.api.sysbase.modules.permission.field.model.dto.SysFieldPermissionCreateDTO;
import com.g00d.api.sysbase.modules.permission.field.model.dto.SysFieldPermissionUpdateDTO;
import com.g00d.api.sysbase.modules.permission.field.model.vo.SysFieldPermissionVO;
import com.g00d.api.sysbase.modules.permission.field.model.query.SysFieldPermissionQO;
import com.g00d.api.sysbase.modules.permission.field.service.ISysFieldPermissionService;

/**
 * 控制器类-字段权限
 */

@ApiController(value = "/permission/field")
public class SysFieldPermissionController extends
                BaseController<SysFieldPermissionCreateDTO, SysFieldPermissionUpdateDTO, SysFieldPermissionVO, SysFieldPermissionQO, ISysFieldPermissionService> {

        /**
         * 获取字段权限映射表
         */
        @GetMapping("/map")
        public ApiResult<Map<String, Map<String, String>>> getFieldMap() {
                return ApiResult.success(SysFieldPermissionScanner.fieldMap);
        }

}