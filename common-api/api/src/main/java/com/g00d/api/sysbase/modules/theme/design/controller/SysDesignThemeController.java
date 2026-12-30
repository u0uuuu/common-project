package com.g00d.api.sysbase.modules.theme.design.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.theme.design.model.dto.SysDesignThemeCreateDTO;
import com.g00d.api.sysbase.modules.theme.design.model.dto.SysDesignThemeUpdateDTO;
import com.g00d.api.sysbase.modules.theme.design.model.vo.SysDesignThemeVO;
import com.g00d.api.sysbase.modules.theme.design.model.query.SysDesignThemeQO;
import com.g00d.api.sysbase.modules.theme.design.service.ISysDesignThemeService;

/**
 * 组件主题管理
 */

@ApiController(value = "/theme/design")
public class SysDesignThemeController
    extends
    BaseController<SysDesignThemeCreateDTO, SysDesignThemeUpdateDTO, SysDesignThemeVO, SysDesignThemeQO, ISysDesignThemeService> {

}