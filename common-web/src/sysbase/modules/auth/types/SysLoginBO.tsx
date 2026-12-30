/**
 * 登录提交的内容
 */
export class SysLoginBO {
  /**
   * 租户id
   */
  tenantId: string = "";

  /**
   * 用户名
   */
  username: string = "";

  /**
   * 密码
   */
  password: string = "";

  /**
   * 验证码
   */
  captcha: string = "";
}
