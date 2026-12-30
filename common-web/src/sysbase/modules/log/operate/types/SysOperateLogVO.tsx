import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 视图类-操作日志
 */
export class SysOperateLogVO extends BaseVO {
  // ======================================================
  // 业务字段

  /**
   * 操作人id
   */
  userId: string = "";

  /**
   * 操作人用户名
   */
  username: string = "";

  /**
   * 操作人昵称或姓名
   */
  nickname: string = "";

  /**
   * 模块
   */
  module: string = "";

  /**
   * 操作名称
   */
  name: string = "";

  /**
   * 操作类型
   */
  type: string = "";

  /**
   * 请求方法
   */
  requestMethod: string = "";

  /**
   * 请求地址
   */
  requestUrl: string = "";

  /**
   * 请求参数
   */
  requestParams: string = "";

  /**
   * 请求结果
   */
  requestResult: string = "";

  /**
   * 是否成功
   */
  success: number = 0;

  /**
   * 错误信息
   */
  errorMsg: string = "";

  /**
   * 浏览器
   */
  brower: string = "";

  /**
   * 操作系统
   */
  os: string = "";

  /**
   * 操作IP
   */
  ip: string = "";

  /**
   * 操作地点
   */
  location: string = "";

  /**
   * 消耗时间
   */
  costTime: string = "";

  /**
   * 操作时间
   */
  time: string = "";

  // ======================================================
  // 关联字段

  // ======================================================
  // 附加字段

  // ======================================================
}
