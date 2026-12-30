package com.g00d.api.sysbase.modules.theme.system.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.theme.system.model.dto.SysSystemThemeCreateDTO;
import com.g00d.api.sysbase.modules.theme.system.model.dto.SysSystemThemeUpdateDTO;
import com.g00d.api.sysbase.modules.theme.system.model.vo.SysSystemThemeVO;
import com.g00d.api.sysbase.modules.theme.system.model.query.SysSystemThemeQO;

public interface ISysSystemThemeService
        extends
        IBaseService<SysSystemThemeCreateDTO, SysSystemThemeUpdateDTO, SysSystemThemeVO, SysSystemThemeQO> {

}
