package com.g00d.api.sysbase.modules.category.content.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.category.content.model.dto.CategoryContentCreateDTO;
import com.g00d.api.sysbase.modules.category.content.model.dto.CategoryContentUpdateDTO;
import com.g00d.api.sysbase.modules.category.content.model.query.CategoryContentQuery;
import com.g00d.api.sysbase.modules.category.content.model.vo.CategoryContentVO;

/**
 * 服务接口-分类内容
 */

public interface ICategoryContentService extends IBaseService<CategoryContentCreateDTO, CategoryContentUpdateDTO, CategoryContentVO, CategoryContentQuery> {

}
