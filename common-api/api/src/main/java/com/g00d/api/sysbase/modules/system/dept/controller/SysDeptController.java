package com.g00d.api.sysbase.modules.system.dept.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.system.dept.model.dto.SysDeptCreateDTO;
import com.g00d.api.sysbase.modules.system.dept.model.dto.SysDeptUpdateDTO;
import com.g00d.api.sysbase.modules.system.dept.model.query.SysDeptQuery;
import com.g00d.api.sysbase.modules.system.dept.model.vo.SysDeptVO;
import com.g00d.api.sysbase.modules.system.dept.service.ISysDeptService;

/**
 * 控制器类-部门
 */

@ApiController(value = "/system/dept")
public class SysDeptController
        extends BaseController<SysDeptCreateDTO, SysDeptUpdateDTO, SysDeptVO, SysDeptQuery, ISysDeptService> {

}
