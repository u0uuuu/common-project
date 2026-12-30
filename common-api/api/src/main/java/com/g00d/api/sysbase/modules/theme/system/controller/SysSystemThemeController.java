package com.g00d.api.sysbase.modules.theme.system.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.theme.system.model.dto.SysSystemThemeCreateDTO;
import com.g00d.api.sysbase.modules.theme.system.model.dto.SysSystemThemeUpdateDTO;
import com.g00d.api.sysbase.modules.theme.system.model.vo.SysSystemThemeVO;
import com.g00d.api.sysbase.modules.theme.system.model.query.SysSystemThemeQO;
import com.g00d.api.sysbase.modules.theme.system.service.ISysSystemThemeService;

/**
 * 系统主题管理
 */

@ApiController(value = "/theme/system")
public class SysSystemThemeController
    extends
    BaseController<SysSystemThemeCreateDTO, SysSystemThemeUpdateDTO, SysSystemThemeVO, SysSystemThemeQO, ISysSystemThemeService> {

}