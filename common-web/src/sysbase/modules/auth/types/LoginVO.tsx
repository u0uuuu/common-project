import type { FunctionPermissionVO } from "../../permission/function/types/FunctionPermissionVO";

/**
 * 登录成功返回的内容
 */
export interface LoginVO {
  /**
   * 登录令牌
   */
  accessToken: string;

  /**
   * 刷新令牌
   */
  refreshToken: string;

  /**
   * 过期时间
   */
  expireTime: string;

  /**
   * 登录时间
   */
  loginTime: string;

  /**
   * 用户名
   */
  username: string;

  /**
   * 昵称
   */
  nickname: string;

  /**
   * 用户头像
   */
  avatar: string;

  /**
   * 菜单列表
   */
  menus: FunctionPermissionVO[];

  /**
   * 前端权限列表
   */
  viewPermissions: string[];

  /**
   * 后端权限列表
   */
  apiPermissions: string[];

  /**
   * 用户信息
   */
  // userVO: UserVO;

  /**
   * 字段权限列表
   */
  // fieldPermissions: string[];
}
