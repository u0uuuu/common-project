package com.g00d.api.sysbase.modules.system.dict.content.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.system.dict.content.model.dto.SysDictContentCreateDTO;
import com.g00d.api.sysbase.modules.system.dict.content.model.dto.SysDictContentUpdateDTO;
import com.g00d.api.sysbase.modules.system.dict.content.model.vo.SysDictContentVO;
import com.g00d.api.sysbase.modules.system.dict.content.model.query.SysDictContentQuery;
import com.g00d.api.sysbase.modules.system.dict.content.service.ISysDictContentService;

/**
 * 控制器类-字典内容
 */

@ApiController(value = "/system/dict/content")
public class SysDictContentController
    extends
    BaseController<SysDictContentCreateDTO, SysDictContentUpdateDTO, SysDictContentVO, SysDictContentQuery, ISysDictContentService> {

}