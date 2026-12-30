package com.g00d.api.sysbase.modules.theme.design.service.impl;

import org.springframework.stereotype.Service;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.theme.design.model.dto.SysDesignThemeCreateDTO;
import com.g00d.api.sysbase.modules.theme.design.model.dto.SysDesignThemeUpdateDTO;
import com.g00d.api.sysbase.modules.theme.design.model.entity.SysDesignThemeEntity;
import com.g00d.api.sysbase.modules.theme.design.model.vo.SysDesignThemeVO;
import com.g00d.api.sysbase.modules.theme.design.model.query.SysDesignThemeQO;
import com.g00d.api.sysbase.modules.theme.design.mapper.SysDesignThemeMapper;
import com.g00d.api.sysbase.modules.theme.design.service.ISysDesignThemeService;

/**
 * 组件主题服务实现类
 */

@Service
public class SysDesignThemeServiceImpl extends
                BaseService<SysDesignThemeCreateDTO, SysDesignThemeUpdateDTO, SysDesignThemeVO, SysDesignThemeQO, SysDesignThemeEntity, SysDesignThemeMapper>
                implements ISysDesignThemeService {

}