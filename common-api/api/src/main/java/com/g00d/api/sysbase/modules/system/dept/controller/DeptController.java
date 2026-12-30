package com.g00d.api.sysbase.modules.system.dept.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.system.dept.model.dto.DeptCreateDTO;
import com.g00d.api.sysbase.modules.system.dept.model.dto.DeptUpdateDTO;
import com.g00d.api.sysbase.modules.system.dept.model.query.DeptQuery;
import com.g00d.api.sysbase.modules.system.dept.model.vo.DeptVO;
import com.g00d.api.sysbase.modules.system.dept.service.IDeptService;

/**
 * 控制器类-部门
 */

@ApiController(value = "/system/dept")
public class DeptController
        extends BaseController<DeptCreateDTO, DeptUpdateDTO, DeptVO, DeptQuery, IDeptService> {

}
