package com.g00d.api.sysbase.modules.category.content.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.category.content.model.dto.SysCategoryContentCreateDTO;
import com.g00d.api.sysbase.modules.category.content.model.dto.SysCategoryContentUpdateDTO;
import com.g00d.api.sysbase.modules.category.content.model.query.SysCategoryContentQuery;
import com.g00d.api.sysbase.modules.category.content.service.ISysCategoryContentService;
import com.g00d.api.sysbase.modules.category.content.model.vo.SysCategoryContentVO;

/**
 * 控制器类-分类内容
 */

@ApiController(value = "/category/content")
public class SysCategoryContentController
    extends BaseController<SysCategoryContentCreateDTO, SysCategoryContentUpdateDTO, SysCategoryContentVO, SysCategoryContentQuery, ISysCategoryContentService> {

}
