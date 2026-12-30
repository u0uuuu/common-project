package com.g00d.api.sysbase.modules.category.title.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.category.title.model.dto.SysCategoryTitleCreateDTO;
import com.g00d.api.sysbase.modules.category.title.model.dto.SysCategoryTitleUpdateDTO;
import com.g00d.api.sysbase.modules.category.title.model.query.SysCategoryTitleQuery;
import com.g00d.api.sysbase.modules.category.title.model.vo.SysCategoryTitleVO;

/**
 * 服务接口-分类标题
 */

public interface ISysCategoryTitleService extends IBaseService<SysCategoryTitleCreateDTO, SysCategoryTitleUpdateDTO, SysCategoryTitleVO, SysCategoryTitleQuery> {

}
