/**
 * AI流式请求的响应消息
 */
export class AiResponseMessage {
  /**
   * AI对话id
   */
  id: string = "";

  /**
   * 会话id
   */
  conversationId: string = "";

  /**
   * 用户消息id
   */
  userMessageId: string = "";

  /**
   * 推理内容
   */
  reasoning: string = "";

  /**
   * 回答内容
   */
  content: string = "";

  /**
   * 模型
   */
  model: string = "";

  /**
   * 推理努力程度
   */
  reasoningEffort?: string;

  /**
   * 提示词消耗的token
   */
  promptTokens: number = 0;

  /**
   * 补全词消耗的token
   */
  completionTokens: number = 0;

  /**
   * 总消耗的token
   */
  totalTokens: number = 0;

  /**
   * 请求开始时间
   */
  requestTime?: string;

  /**
   * 第一个token的输出时间
   */
  firstTokenTime?: string;

  /**
   * 请求结束时间
   */
  finishTime?: string;

  /**
   * 第一个token消耗时长
   */
  firstTokenCostTime?: number;

  /**
   * 输出消耗时长
   */
  outputCostTime?: number;

  /**
   * 总消耗时长
   */
  totalCostTime?: number;

  /**
   * 平均Token输出速度
   */
  avgTokenOutputSpeed?: number;
}

export type AiResponsePackage = {
  data: string;
};
