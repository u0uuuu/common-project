import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 视图类-登录日志
 */
export class SysLoginLogVO extends BaseVO {
  // ======================================================
  // 业务字段

  /**
   * 用户id
   */
  userId: string = "";

  /**
   * 用户名
   */
  username: string = "";

  /**
   * 用户昵称
   */
  nickname: string = "";

  /**
   * 登录方式: Web/APP/客户端
   */
  type: string = "";

  /**
   * 登录时间
   */
  time: string = "";

  /**
   * 登录IP
   */
  ip: string = "";

  /**
   * 登录地点
   */
  location: string = "";

  /**
   * 客户端User-Agent
   */
  userAgent: string = "";

  /**
   * 浏览器
   */
  brower: string = "";

  /**
   * 操作系统
   */
  os: string = "";

  /**
   * 登录是否成功
   */
  success: boolean = false;

  /**
   * 错误信息
   */
  errorMsg: string = "";

  // ======================================================
  // 关联字段

  // ======================================================
  // 附加字段

  // ======================================================
}
