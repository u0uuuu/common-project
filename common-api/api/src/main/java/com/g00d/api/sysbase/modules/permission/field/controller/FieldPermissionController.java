package com.g00d.api.sysbase.modules.permission.field.controller;

import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.common.model.vo.ApiResult;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldPermissionScanner;
import com.g00d.api.sysbase.modules.permission.field.model.dto.FieldPermissionCreateDTO;
import com.g00d.api.sysbase.modules.permission.field.model.dto.FieldPermissionUpdateDTO;
import com.g00d.api.sysbase.modules.permission.field.model.vo.FieldPermissionVO;
import com.g00d.api.sysbase.modules.permission.field.model.query.FieldPermissionQO;
import com.g00d.api.sysbase.modules.permission.field.service.IFieldPermissionService;

/**
 * 控制器类-字段权限
 */

@ApiController(value = "/permission/field")
public class FieldPermissionController extends
                BaseController<FieldPermissionCreateDTO, FieldPermissionUpdateDTO, FieldPermissionVO, FieldPermissionQO, IFieldPermissionService> {

        /**
         * 获取字段权限映射表
         */
        @GetMapping("/map")
        public ApiResult<Map<String, Map<String, String>>> getFieldMap() {
                return ApiResult.success(FieldPermissionScanner.fieldMap);
        }

}