package com.g00d.api.sysbase.modules.system.dict.title.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.system.dict.title.model.dto.SysDictTitleCreateDTO;
import com.g00d.api.sysbase.modules.system.dict.title.model.dto.SysDictTitleUpdateDTO;
import com.g00d.api.sysbase.modules.system.dict.title.model.vo.SysDictTitleVO;
import com.g00d.api.sysbase.modules.system.dict.title.model.query.SysDictTitleQO;

/**
 * 服务接口-字典标题
 */

public interface ISysDictTitleService extends IBaseService<SysDictTitleCreateDTO, SysDictTitleUpdateDTO, SysDictTitleVO, SysDictTitleQO> {

}
