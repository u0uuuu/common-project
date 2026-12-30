package com.g00d.api.sysbase.modules.tag.content.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.tag.content.model.dto.TagContentCreateDTO;
import com.g00d.api.sysbase.modules.tag.content.model.dto.TagContentUpdateDTO;
import com.g00d.api.sysbase.modules.tag.content.model.query.TagContentQuery;
import com.g00d.api.sysbase.modules.tag.content.service.ITagContentService;
import com.g00d.api.sysbase.modules.tag.content.model.vo.TagContentVO;

/**
 * 控制器类-标签内容
 */

@ApiController(value = "/tag/content")
public class TagContentController
    extends BaseController<TagContentCreateDTO, TagContentUpdateDTO, TagContentVO, TagContentQuery, ITagContentService> {

}
