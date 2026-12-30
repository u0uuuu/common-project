package com.g00d.api.sysbase.modules.theme.design.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.theme.design.model.dto.SysDesignThemeCreateDTO;
import com.g00d.api.sysbase.modules.theme.design.model.dto.SysDesignThemeUpdateDTO;
import com.g00d.api.sysbase.modules.theme.design.model.vo.SysDesignThemeVO;
import com.g00d.api.sysbase.modules.theme.design.model.query.SysDesignThemeQO;

public interface ISysDesignThemeService
                extends IBaseService<SysDesignThemeCreateDTO, SysDesignThemeUpdateDTO, SysDesignThemeVO, SysDesignThemeQO> {

}
