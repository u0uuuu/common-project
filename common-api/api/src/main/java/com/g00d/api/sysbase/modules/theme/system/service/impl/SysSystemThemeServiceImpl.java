package com.g00d.api.sysbase.modules.theme.system.service.impl;

import org.springframework.stereotype.Service;
import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.theme.system.model.dto.SysSystemThemeCreateDTO;
import com.g00d.api.sysbase.modules.theme.system.model.dto.SysSystemThemeUpdateDTO;
import com.g00d.api.sysbase.modules.theme.system.model.entity.SysSystemThemeEntity;
import com.g00d.api.sysbase.modules.theme.system.model.vo.SysSystemThemeVO;
import com.g00d.api.sysbase.modules.theme.system.model.query.SysSystemThemeQO;
import com.g00d.api.sysbase.modules.theme.system.mapper.SysSystemThemeMapper;
import com.g00d.api.sysbase.modules.theme.system.service.ISysSystemThemeService;

/**
 * 系统主题服务实现类
 */

@Service
public class SysSystemThemeServiceImpl extends
                BaseService<SysSystemThemeCreateDTO, SysSystemThemeUpdateDTO, SysSystemThemeVO, SysSystemThemeQO, SysSystemThemeEntity, SysSystemThemeMapper>
                implements ISysSystemThemeService {

}