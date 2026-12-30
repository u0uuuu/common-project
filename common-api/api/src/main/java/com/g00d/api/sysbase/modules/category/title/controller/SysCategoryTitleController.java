package com.g00d.api.sysbase.modules.category.title.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.category.title.model.dto.SysCategoryTitleCreateDTO;
import com.g00d.api.sysbase.modules.category.title.model.dto.SysCategoryTitleUpdateDTO;
import com.g00d.api.sysbase.modules.category.title.model.query.SysCategoryTitleQuery;
import com.g00d.api.sysbase.modules.category.title.service.ISysCategoryTitleService;
import com.g00d.api.sysbase.modules.category.title.model.vo.SysCategoryTitleVO;

/**
 * 控制器类-分类标题
 */

@ApiController(value = "/category/title")
public class SysCategoryTitleController
    extends BaseController<SysCategoryTitleCreateDTO, SysCategoryTitleUpdateDTO, SysCategoryTitleVO, SysCategoryTitleQuery, ISysCategoryTitleService> {

}
