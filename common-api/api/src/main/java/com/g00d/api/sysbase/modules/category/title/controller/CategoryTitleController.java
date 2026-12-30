package com.g00d.api.sysbase.modules.category.title.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.category.title.model.dto.CategoryTitleCreateDTO;
import com.g00d.api.sysbase.modules.category.title.model.dto.CategoryTitleUpdateDTO;
import com.g00d.api.sysbase.modules.category.title.model.query.CategoryTitleQuery;
import com.g00d.api.sysbase.modules.category.title.service.ICategoryTitleService;
import com.g00d.api.sysbase.modules.category.title.model.vo.CategoryTitleVO;

/**
 * 控制器类-分类标题
 */

@ApiController(value = "/category/title")
public class CategoryTitleController
    extends BaseController<CategoryTitleCreateDTO, CategoryTitleUpdateDTO, CategoryTitleVO, CategoryTitleQuery, ICategoryTitleService> {

}
