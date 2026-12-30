package com.g00d.api.sysbase.modules.tag.content.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.tag.content.model.dto.SysTagContentCreateDTO;
import com.g00d.api.sysbase.modules.tag.content.model.dto.SysTagContentUpdateDTO;
import com.g00d.api.sysbase.modules.tag.content.model.query.SysTagContentQuery;
import com.g00d.api.sysbase.modules.tag.content.service.ISysTagContentService;
import com.g00d.api.sysbase.modules.tag.content.model.vo.SysTagContentVO;

/**
 * 控制器类-标签内容
 */

@ApiController(value = "/tag/content")
public class SysTagContentController
    extends BaseController<SysTagContentCreateDTO, SysTagContentUpdateDTO, SysTagContentVO, SysTagContentQuery, ISysTagContentService> {

}
