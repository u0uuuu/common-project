package com.g00d.api.sysbase.modules.auth.service.impl;

import org.springframework.stereotype.Service;

import com.g00d.api.sysbase.modules.auth.model.dto.SysLoginDTO;
import com.g00d.api.sysbase.modules.auth.model.dto.SysRegisterDTO;
import com.g00d.api.sysbase.modules.auth.model.vo.SysAuthVO;
import com.g00d.api.sysbase.modules.auth.model.vo.SysLoginPageInfoVO;
import com.g00d.api.sysbase.modules.auth.manager.SysAuthManager;
import com.g00d.api.sysbase.modules.auth.service.ISysAuthService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class SysAuthServiceImpl implements ISysAuthService {

  private final SysAuthManager sysAuthManager;

  /**
   * 获取登录页信息
   */
  @Override
  public SysLoginPageInfoVO loginPageInfo(String host) {
    return sysAuthManager.loginPageInfo(host);
  }

  /*
   * 登录
   */
  @Override
  public SysAuthVO login(SysLoginDTO sysLoginDTO) {
    return sysAuthManager.login(sysLoginDTO);
  }

  /*
   * 注册
   */
  @Override
  public void register(SysRegisterDTO sysRegisterDTO) {
  }

  /*
   * 登出
   */
  @Override
  public void logout() {
    // 注销当前会话并移除缓存。
    sysAuthManager.logout();
  }

  /*
   * 检查Token
   */
  @Override
  public void checkToken() {
    // 校验令牌与认证上下文。
    sysAuthManager.checkToken();
  }

  /*
   * 更新Token
   */
  @Override
  public void updateToken() {
    // 按系统配置延长当前会话有效期。
    sysAuthManager.updateToken();
  }

}
