package com.g00d.api.sysbase.modules.auth.service;

import com.g00d.api.sysbase.modules.auth.model.dto.LoginDTO;
import com.g00d.api.sysbase.modules.auth.model.dto.RegisterDTO;
import com.g00d.api.sysbase.modules.auth.model.vo.AuthVO;
import com.g00d.api.sysbase.modules.auth.model.vo.LoginPageInfoVO;

public interface IAuthService {

  /**
   * 获取登录页信息
   */
  public LoginPageInfoVO loginPageInfo(String host);

  /*
   * 登录
   */
  public AuthVO login(LoginDTO loginBO);

  /*
   * 注册
   */
  public void register(RegisterDTO registerBO);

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
