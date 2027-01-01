package com.g00d.api.sysbase.modules.config.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.config.model.dto.ConfigCreateDTO;
import com.g00d.api.sysbase.modules.config.model.dto.ConfigUpdateDTO;
import com.g00d.api.sysbase.modules.config.model.query.ConfigQuery;
import com.g00d.api.sysbase.modules.config.service.IConfigService;
import com.g00d.api.sysbase.modules.config.model.vo.ConfigVO;

/**
 * 控制器类-配置
 */

@ApiController(value = "/config")
public class ConfigController
    extends BaseController<ConfigCreateDTO, ConfigUpdateDTO, ConfigVO, ConfigQuery, IConfigService> {

}
