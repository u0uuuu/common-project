package com.g00d.api.sysbase.modules.system.dict.title.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.system.dict.title.model.dto.DictTitleCreateDTO;
import com.g00d.api.sysbase.modules.system.dict.title.model.dto.DictTitleUpdateDTO;
import com.g00d.api.sysbase.modules.system.dict.title.model.vo.DictTitleVO;
import com.g00d.api.sysbase.modules.system.dict.title.model.query.DictTitleQO;

/**
 * 服务接口-字典标题
 */

public interface IDictTitleService extends IBaseService<DictTitleCreateDTO, DictTitleUpdateDTO, DictTitleVO, DictTitleQO> {

}
