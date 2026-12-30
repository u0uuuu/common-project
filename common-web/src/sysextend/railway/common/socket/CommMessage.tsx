/**
 * 通用通信消息包装类
 * 用于标准化前后端数据交换格式
 */
export class CommMessage {
  /**
   * 消息类型
   */
  public type: string = "";

  /**
   * 消息内容
   */
  public content: string = "";

  /**
   * 构造函数
   * @param type 消息类型标识
   * @param content 消息主体内容（字符串格式）
   */
  constructor(type: string = "", content: string = "") {
    this.type = type;
    this.content = content;
  }

}