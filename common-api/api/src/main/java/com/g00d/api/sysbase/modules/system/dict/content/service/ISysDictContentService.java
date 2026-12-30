package com.g00d.api.sysbase.modules.system.dict.content.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.system.dict.content.model.dto.SysDictContentCreateDTO;
import com.g00d.api.sysbase.modules.system.dict.content.model.dto.SysDictContentUpdateDTO;
import com.g00d.api.sysbase.modules.system.dict.content.model.vo.SysDictContentVO;
import com.g00d.api.sysbase.modules.system.dict.content.model.query.SysDictContentQuery;

/**
 * 服务接口-字典内容
 */

public interface ISysDictContentService
    extends IBaseService<SysDictContentCreateDTO, SysDictContentUpdateDTO, SysDictContentVO, SysDictContentQuery> {

}