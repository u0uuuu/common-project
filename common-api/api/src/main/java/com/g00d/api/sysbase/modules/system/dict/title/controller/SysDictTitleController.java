package com.g00d.api.sysbase.modules.system.dict.title.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.system.dict.title.model.dto.SysDictTitleCreateDTO;
import com.g00d.api.sysbase.modules.system.dict.title.model.dto.SysDictTitleUpdateDTO;
import com.g00d.api.sysbase.modules.system.dict.title.model.vo.SysDictTitleVO;
import com.g00d.api.sysbase.modules.system.dict.title.model.query.SysDictTitleQO;
import com.g00d.api.sysbase.modules.system.dict.title.service.ISysDictTitleService;

/**
 * 字典标题管理
 */

@ApiController(value = "/system/dict/title")
public class SysDictTitleController
                extends BaseController<SysDictTitleCreateDTO, SysDictTitleUpdateDTO, SysDictTitleVO, SysDictTitleQO, ISysDictTitleService> {

}