/**
 * 通用返回结果
 */
export interface ApiResult<T> {
  /**
   * 消息状态码
   */
  code: number;

  /**
   * 消息内容
   */
  msg: string;

  /**
   * 数据对象
   */
  data: T;
}
