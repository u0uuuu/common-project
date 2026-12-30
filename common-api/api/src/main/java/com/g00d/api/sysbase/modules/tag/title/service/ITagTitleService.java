package com.g00d.api.sysbase.modules.tag.title.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.tag.title.model.dto.TagTitleCreateDTO;
import com.g00d.api.sysbase.modules.tag.title.model.dto.TagTitleUpdateDTO;
import com.g00d.api.sysbase.modules.tag.title.model.query.TagTitleQuery;
import com.g00d.api.sysbase.modules.tag.title.model.vo.TagTitleVO;

/**
 * 服务接口-标签标题
 */

public interface ITagTitleService extends IBaseService<TagTitleCreateDTO, TagTitleUpdateDTO, TagTitleVO, TagTitleQuery> {

}
