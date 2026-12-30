package com.g00d.api.sysbase.modules.system.post.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.system.post.model.dto.SysPostCreateDTO;
import com.g00d.api.sysbase.modules.system.post.model.dto.SysPostUpdateDTO;
import com.g00d.api.sysbase.modules.system.post.model.query.SysPostQuery;
import com.g00d.api.sysbase.modules.system.post.model.vo.SysPostVO;

/**
 * 服务接口-岗位
 */

public interface ISysPostService extends IBaseService<SysPostCreateDTO, SysPostUpdateDTO, SysPostVO, SysPostQuery> {

}
