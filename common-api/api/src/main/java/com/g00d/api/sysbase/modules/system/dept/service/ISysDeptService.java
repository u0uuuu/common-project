package com.g00d.api.sysbase.modules.system.dept.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.system.dept.model.dto.SysDeptCreateDTO;
import com.g00d.api.sysbase.modules.system.dept.model.dto.SysDeptUpdateDTO;
import com.g00d.api.sysbase.modules.system.dept.model.query.SysDeptQuery;
import com.g00d.api.sysbase.modules.system.dept.model.vo.SysDeptVO;

/**
 * 服务接口-部门
 */

public interface ISysDeptService extends IBaseService<SysDeptCreateDTO, SysDeptUpdateDTO, SysDeptVO, SysDeptQuery> {

}
