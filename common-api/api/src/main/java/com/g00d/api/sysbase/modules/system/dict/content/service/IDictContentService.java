package com.g00d.api.sysbase.modules.system.dict.content.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.system.dict.content.model.dto.DictContentCreateDTO;
import com.g00d.api.sysbase.modules.system.dict.content.model.dto.DictContentUpdateDTO;
import com.g00d.api.sysbase.modules.system.dict.content.model.vo.DictContentVO;
import com.g00d.api.sysbase.modules.system.dict.content.model.query.DictContentQuery;

/**
 * 服务接口-字典内容
 */

public interface IDictContentService
    extends IBaseService<DictContentCreateDTO, DictContentUpdateDTO, DictContentVO, DictContentQuery> {

}