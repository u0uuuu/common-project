package com.g00d.api.sysbase.modules.auth.service;

import com.g00d.api.sysbase.modules.auth.model.dto.SysLoginDTO;
import com.g00d.api.sysbase.modules.auth.model.dto.SysRegisterDTO;
import com.g00d.api.sysbase.modules.auth.model.vo.SysAuthVO;
import com.g00d.api.sysbase.modules.auth.model.vo.SysLoginPageInfoVO;

public interface ISysAuthService {

  /**
   * 获取登录页信息
   */
  public SysLoginPageInfoVO loginPageInfo(String host);

  /*
   * 登录
   */
  public SysAuthVO login(SysLoginDTO sysLoginBO);

  /*
   * 注册
   */
  public void register(SysRegisterDTO sysRegisterBO);

  /*
   * 登出
   */
  public void logout();

  /*
   * 检查Token
   */
  public void checkToken();

  /*
   * 更新Token
   */
  public void updateToken();

}
