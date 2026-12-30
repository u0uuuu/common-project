package com.g00d.api.sysbase.modules.category.content.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.category.content.model.dto.SysCategoryContentCreateDTO;
import com.g00d.api.sysbase.modules.category.content.model.dto.SysCategoryContentUpdateDTO;
import com.g00d.api.sysbase.modules.category.content.model.query.SysCategoryContentQuery;
import com.g00d.api.sysbase.modules.category.content.model.vo.SysCategoryContentVO;

/**
 * 服务接口-分类内容
 */

public interface ISysCategoryContentService extends IBaseService<SysCategoryContentCreateDTO, SysCategoryContentUpdateDTO, SysCategoryContentVO, SysCategoryContentQuery> {

}
