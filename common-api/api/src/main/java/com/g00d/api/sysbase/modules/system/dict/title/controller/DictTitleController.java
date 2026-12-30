package com.g00d.api.sysbase.modules.system.dict.title.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.system.dict.title.model.dto.DictTitleCreateDTO;
import com.g00d.api.sysbase.modules.system.dict.title.model.dto.DictTitleUpdateDTO;
import com.g00d.api.sysbase.modules.system.dict.title.model.vo.DictTitleVO;
import com.g00d.api.sysbase.modules.system.dict.title.model.query.DictTitleQO;
import com.g00d.api.sysbase.modules.system.dict.title.service.IDictTitleService;

/**
 * 字典标题管理
 */

@ApiController(value = "/system/dict/title")
public class DictTitleController
                extends BaseController<DictTitleCreateDTO, DictTitleUpdateDTO, DictTitleVO, DictTitleQO, IDictTitleService> {

}