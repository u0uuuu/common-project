package com.g00d.api.sysbase.modules.system.user.enums;

public enum SysUserType {

  /*
   * 平台管理员
   */
  PLATFORM_ADMIN("PLATFORM_ADMIN"),

  /**
   * 租户管理员
   */
  TENANT_ADMIN("TENANT_ADMIN"),

  /**
   * 租户用户
   */
  TENANT_USER("TENANT_USER"),

  /**
   * 演示用户
   */
  DEMO_USER("DEMO_USER"),
  ;

  SysUserType(String type) {
    this.type = type;
  }

  private String type;

  public String getType() {
    return this.type;
  }

  public void setType(String type) {
    this.type = type;
  }

}
