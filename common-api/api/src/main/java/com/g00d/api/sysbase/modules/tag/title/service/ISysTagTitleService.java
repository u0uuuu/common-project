package com.g00d.api.sysbase.modules.tag.title.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.tag.title.model.dto.SysTagTitleCreateDTO;
import com.g00d.api.sysbase.modules.tag.title.model.dto.SysTagTitleUpdateDTO;
import com.g00d.api.sysbase.modules.tag.title.model.query.SysTagTitleQuery;
import com.g00d.api.sysbase.modules.tag.title.model.vo.SysTagTitleVO;

/**
 * 服务接口-标签标题
 */

public interface ISysTagTitleService extends IBaseService<SysTagTitleCreateDTO, SysTagTitleUpdateDTO, SysTagTitleVO, SysTagTitleQuery> {

}
