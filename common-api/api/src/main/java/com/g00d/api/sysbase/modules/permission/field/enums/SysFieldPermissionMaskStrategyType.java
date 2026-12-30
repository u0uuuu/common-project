package com.g00d.api.sysbase.modules.permission.field.enums;

/**
 * 字段权限脱敏策略类型
 */
public enum SysFieldPermissionMaskStrategyType {
  /*
   * 显示字段
   */
  SHOW("SHOW"),

  /**
   * 隐藏字段
   */
  HIDDEN("HIDE"),

  /**
   * 全部星号
   */
  FULL("FULL"),

  /**
   * 保留前缀
   */
  KEEP_PREFIX("KEEP_PREFIX"),

  /**
   * 保留后缀
   */
  KEEP_SUFFIX("KEEP_SUFFIX"),

  /**
   * 保留中间部分
   */
  KEEP_MIDDLE("KEEP_MIDDLE"),

  /**
   * 保留前缀和后缀
   */
  KEEP_BOTH("KEEP_BOTH"),

  /**
   * 中国身份证号
   */
  CHINESE_IDCARD("CHINESE_IDCARD"),

  /**
   * 邮箱
   */
  EMAIL("EMAIL"),

  /**
   * 手机号
   */
  PHONE("PHONE"),

  /**
   * 密码
   */
  PASSWORD("PASSWORD"),

  /**
   * 银行卡
   */
  BANK_CARD("BANK_CARD"),

  /**
   * 地址
   */
  ADDRESS("ADDRESS"),

  /**
   * 姓名
   */
  NAME("NAME"),

  /**
   * MD5加密
   */
  MD5("MD5"),

  ;

  SysFieldPermissionMaskStrategyType(String type) {
    this.type = type;
  }

  private String type;

  public String getType() {
    return this.type;
  }

}
