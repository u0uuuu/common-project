package com.g00d.api.sysbase.modules.system.dept.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.system.dept.model.dto.DeptCreateDTO;
import com.g00d.api.sysbase.modules.system.dept.model.dto.DeptUpdateDTO;
import com.g00d.api.sysbase.modules.system.dept.model.query.DeptQuery;
import com.g00d.api.sysbase.modules.system.dept.model.vo.DeptVO;

/**
 * 服务接口-部门
 */

public interface IDeptService extends IBaseService<DeptCreateDTO, DeptUpdateDTO, DeptVO, DeptQuery> {

}
