package com.g00d.api.sysbase.modules.system.dict.content.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.system.dict.content.model.dto.DictContentCreateDTO;
import com.g00d.api.sysbase.modules.system.dict.content.model.dto.DictContentUpdateDTO;
import com.g00d.api.sysbase.modules.system.dict.content.model.vo.DictContentVO;
import com.g00d.api.sysbase.modules.system.dict.content.model.query.DictContentQuery;
import com.g00d.api.sysbase.modules.system.dict.content.service.IDictContentService;

/**
 * 控制器类-字典内容
 */

@ApiController(value = "/system/dict/content")
public class DictContentController
    extends
    BaseController<DictContentCreateDTO, DictContentUpdateDTO, DictContentVO, DictContentQuery, IDictContentService> {

}