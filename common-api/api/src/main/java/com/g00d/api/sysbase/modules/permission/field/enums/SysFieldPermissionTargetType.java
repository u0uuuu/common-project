package com.g00d.api.sysbase.modules.permission.field.enums;

/**
 * 字段权限目标类型
 */
public enum SysFieldPermissionTargetType {

  /**
   * 全部租户
   */
  ALL_TENANT("ALL_TENANT"),

  /**
   * 租户
   */
  TENANT("TENANT"),

  /**
   * 全部用户
   */
  ALL_USER("ALL_USER"),

  /**
   * 全部租户用户
   */
  ALL_TENANT_USER("ALL_TENANT_USER"),

  /**
   * 用户
   */
  USER("USER"),

  /**
   * 全部角色
   */
  ALL_ROLE("ALL_ROLE"),

  /**
   * 角色
   */
  ROLE("ROLE"),

  /**
   * 全部部门
   */
  ALL_DEPT("ALL_DEPT"),

  /**
   * 部门
   */
  DEPT("DEPT"),

  /**
   * 全部岗位
   */
  ALL_POST("ALL_POST"),

  /**
   * 岗位
   */
  POST("POST"),

  ;

  SysFieldPermissionTargetType(String type) {
    this.type = type;
  }

  private String type;

  public String getType() {
    return this.type;
  }

}
