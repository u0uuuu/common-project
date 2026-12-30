/**
 * AI流式请求的消息
 */
export class AiRequestMessage {
  /**
   * 会话id
   */
  conversationId: string = "";

  /**
   * 模型
   */
  model: string = "";

  /**
   * 推理级别
   */
  reasoningEffort: string = "";

  /**
   * 提示
   */
  prompt: string = "";
}
