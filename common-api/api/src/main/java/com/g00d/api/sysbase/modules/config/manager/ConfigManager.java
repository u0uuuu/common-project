package com.g00d.api.sysbase.modules.config.manager;

import org.springframework.stereotype.Component;
import com.g00d.api.sysbase.common.manager.BaseManager;
import com.g00d.api.sysbase.modules.config.model.entity.ConfigEntity;
import com.g00d.api.sysbase.modules.config.mapper.ConfigMapper;

/**
 * 功能类-配置
 */

@Component
public class ConfigManager extends BaseManager<ConfigEntity, ConfigMapper> {

}
