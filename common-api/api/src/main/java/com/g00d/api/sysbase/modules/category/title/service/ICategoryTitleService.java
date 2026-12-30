package com.g00d.api.sysbase.modules.category.title.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.category.title.model.dto.CategoryTitleCreateDTO;
import com.g00d.api.sysbase.modules.category.title.model.dto.CategoryTitleUpdateDTO;
import com.g00d.api.sysbase.modules.category.title.model.query.CategoryTitleQuery;
import com.g00d.api.sysbase.modules.category.title.model.vo.CategoryTitleVO;

/**
 * 服务接口-分类标题
 */

public interface ICategoryTitleService extends IBaseService<CategoryTitleCreateDTO, CategoryTitleUpdateDTO, CategoryTitleVO, CategoryTitleQuery> {

}
