package com.g00d.api.sysbase.modules.tag.content.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.tag.content.model.dto.SysTagContentCreateDTO;
import com.g00d.api.sysbase.modules.tag.content.model.dto.SysTagContentUpdateDTO;
import com.g00d.api.sysbase.modules.tag.content.model.query.SysTagContentQuery;
import com.g00d.api.sysbase.modules.tag.content.model.vo.SysTagContentVO;

/**
 * 服务接口-标签内容
 */

public interface ISysTagContentService extends IBaseService<SysTagContentCreateDTO, SysTagContentUpdateDTO, SysTagContentVO, SysTagContentQuery> {

}
