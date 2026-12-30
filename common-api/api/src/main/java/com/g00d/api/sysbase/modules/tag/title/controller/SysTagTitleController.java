package com.g00d.api.sysbase.modules.tag.title.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.tag.title.model.dto.SysTagTitleCreateDTO;
import com.g00d.api.sysbase.modules.tag.title.model.dto.SysTagTitleUpdateDTO;
import com.g00d.api.sysbase.modules.tag.title.model.query.SysTagTitleQuery;
import com.g00d.api.sysbase.modules.tag.title.service.ISysTagTitleService;
import com.g00d.api.sysbase.modules.tag.title.model.vo.SysTagTitleVO;

/**
 * 控制器类-标签标题
 */

@ApiController(value = "/tag/title")
public class SysTagTitleController
    extends BaseController<SysTagTitleCreateDTO, SysTagTitleUpdateDTO, SysTagTitleVO, SysTagTitleQuery, ISysTagTitleService> {

}
