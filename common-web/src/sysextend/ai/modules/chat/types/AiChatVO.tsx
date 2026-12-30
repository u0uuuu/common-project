import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 视图类-AI对话
 */
export interface AiChatVO extends BaseVO {
  /** 角色 */
  role: string;

  /** 内容 */
  content: string;

  /** 模型推理内容 */
  reasoning: string;

  /**
   * 消息类型
   */
  type: "reasoning" | "content";

  /** 提示词消耗的token */
  promptTokens: number;

  /** 补全词消耗的token */
  completionTokens: number;

  /** 总消耗的token */
  totalTokens: number;

  /** 模型名称 */
  model?: string;

  /** 推理努力程度 */
  reasoningEffort?: string;

  /** 请求开始时间 */
  requestTime?: string;

  /** 第一个token的输出时间 */
  firstTokenTime?: string;

  /** 请求结束时间 */
  finishTime?: string;

  /** 第一个token消耗时长 */
  firstTokenCostTime?: number;

  /** 输出消耗时长 */
  outputCostTime?: number;

  /** 总消耗时长 */
  totalCostTime?: number;

  /** 平均Token输出速度 */
  avgTokenOutputSpeed?: number;

  /** 用户消息id */
  userMessageId?: string;

  /** 会话id */
  conversationId?: string;
}
