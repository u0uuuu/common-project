package com.g00d.api.sysbase.modules.category.content.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.category.content.model.dto.CategoryContentCreateDTO;
import com.g00d.api.sysbase.modules.category.content.model.dto.CategoryContentUpdateDTO;
import com.g00d.api.sysbase.modules.category.content.model.query.CategoryContentQuery;
import com.g00d.api.sysbase.modules.category.content.service.ICategoryContentService;
import com.g00d.api.sysbase.modules.category.content.model.vo.CategoryContentVO;

/**
 * 控制器类-分类内容
 */

@ApiController(value = "/category/content")
public class CategoryContentController
    extends BaseController<CategoryContentCreateDTO, CategoryContentUpdateDTO, CategoryContentVO, CategoryContentQuery, ICategoryContentService> {

}
