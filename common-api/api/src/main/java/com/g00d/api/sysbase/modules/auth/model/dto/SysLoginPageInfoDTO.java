package com.g00d.api.sysbase.modules.auth.model.dto;

import lombok.Data;

/**
 * 登录页面信息DTO
 */

@Data
public class SysLoginPageInfoDTO {

  /**
   * Saas租户编码
   */
  private String code1;

  /**
   * Saas套餐编码
   */
  private String code2;
}
