package com.g00d.api.sysbase.modules.auth.service.impl;

import org.springframework.stereotype.Service;

import com.g00d.api.sysbase.modules.auth.model.dto.LoginDTO;
import com.g00d.api.sysbase.modules.auth.model.dto.RegisterDTO;
import com.g00d.api.sysbase.modules.auth.model.vo.AuthVO;
import com.g00d.api.sysbase.modules.auth.model.vo.LoginPageInfoVO;
import com.g00d.api.sysbase.modules.auth.manager.AuthManager;
import com.g00d.api.sysbase.modules.auth.service.IAuthService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements IAuthService {

  private final AuthManager authManager;

  /**
   * 获取登录页信息
   */
  @Override
  public LoginPageInfoVO loginPageInfo(String host) {
    return authManager.loginPageInfo(host);
  }

  /*
   * 登录
   */
  @Override
  public AuthVO login(LoginDTO loginDTO) {
    return authManager.login(loginDTO);
  }

  /*
   * 注册
   */
  @Override
  public void register(RegisterDTO registerDTO) {
  }

  /*
   * 登出
   */
  @Override
  public void logout() {
    // 注销当前会话并移除缓存。
    authManager.logout();
  }

  /*
   * 检查Token
   */
  @Override
  public void checkToken() {
    // 校验令牌与认证上下文。
    authManager.checkToken();
  }

  /*
   * 更新Token
   */
  @Override
  public void updateToken() {
    // 按系统配置延长当前会话有效期。
    authManager.updateToken();
  }

}
