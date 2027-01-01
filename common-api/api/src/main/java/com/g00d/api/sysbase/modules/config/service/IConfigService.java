package com.g00d.api.sysbase.modules.config.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.config.model.dto.ConfigCreateDTO;
import com.g00d.api.sysbase.modules.config.model.dto.ConfigUpdateDTO;
import com.g00d.api.sysbase.modules.config.model.query.ConfigQuery;
import com.g00d.api.sysbase.modules.config.model.vo.ConfigVO;

/**
 * 服务接口-配置
 */

public interface IConfigService extends IBaseService<ConfigCreateDTO, ConfigUpdateDTO, ConfigVO, ConfigQuery> {

}
