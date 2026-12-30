package com.g00d.api.sysbase.modules.tag.title.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.tag.title.model.dto.TagTitleCreateDTO;
import com.g00d.api.sysbase.modules.tag.title.model.dto.TagTitleUpdateDTO;
import com.g00d.api.sysbase.modules.tag.title.model.query.TagTitleQuery;
import com.g00d.api.sysbase.modules.tag.title.service.ITagTitleService;
import com.g00d.api.sysbase.modules.tag.title.model.vo.TagTitleVO;

/**
 * 控制器类-标签标题
 */

@ApiController(value = "/tag/title")
public class TagTitleController
    extends BaseController<TagTitleCreateDTO, TagTitleUpdateDTO, TagTitleVO, TagTitleQuery, ITagTitleService> {

}
