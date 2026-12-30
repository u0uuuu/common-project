package com.g00d.api.sysbase.modules.tag.content.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.tag.content.model.dto.TagContentCreateDTO;
import com.g00d.api.sysbase.modules.tag.content.model.dto.TagContentUpdateDTO;
import com.g00d.api.sysbase.modules.tag.content.model.query.TagContentQuery;
import com.g00d.api.sysbase.modules.tag.content.model.vo.TagContentVO;

/**
 * 服务接口-标签内容
 */

public interface ITagContentService extends IBaseService<TagContentCreateDTO, TagContentUpdateDTO, TagContentVO, TagContentQuery> {

}
