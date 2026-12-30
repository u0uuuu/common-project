package com.g00d.api.sysbase.modules.auth.model.vo;

import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import lombok.Builder;
import lombok.Data;

/**
 * 登录页面信息VO
 */

@Data
@Builder
public class SysLoginPageInfoVO {

  /**
   * Saas租户id
   */
  @JsonSerialize(using = ToStringSerializer.class)
  private Long id;

  /**
   * 系统标题
   */
  private String title;

  /**
   * Saas租户名称
   */
  private String name;

  /**
   * 登陆页面样式
   */
  private String style;

}
