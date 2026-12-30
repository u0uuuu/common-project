package com.g00d.api.sysextend.ai.chat.model.dto;

import java.time.Duration;
import java.time.LocalDateTime;

import org.springframework.ai.chat.messages.AssistantMessage;
import org.springframework.ai.chat.metadata.ChatResponseMetadata;
import org.springframework.ai.chat.metadata.Usage;
import org.springframework.ai.chat.model.ChatResponse;

import com.g00d.api.sysextend.ai.chat.model.vo.AiResponseMessage;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AiChatRecorder {

  /**
   * 构造函数
   */
  public AiChatRecorder(AiRequestMessageBO msg, Long id, Long userMessageId) {
    this.id = id;
    this.userMessageId = userMessageId;
    this.start(msg);
  }

  /**
   * AI对话id
   */
  private Long id;

  /**
   * 会话id
   */
  private Long conversationId;

  /**
   * 用户消息id
   */
  private Long userMessageId;

  /**
   * 推理内容
   */
  private StringBuilder reasoning = new StringBuilder();

  /**
   * 回答内容
   */
  private StringBuilder content = new StringBuilder();

  /**
   * 提示词消耗的token
   */
  private Integer promptTokens = 0;

  /**
   * 补全词消耗的token
   */
  private Integer completionTokens = 0;

  /**
   * 总消耗的token
   */
  private Integer totalTokens = 0;

  /**
   * 模型名称
   */
  private String model;

  /**
   * 推理努力程度
   */
  private String reasoningEffort;

  /**
   * 请求开始时间
   */
  private LocalDateTime requestTime;

  /**
   * 第一个token的输出时间
   */
  private LocalDateTime firstTokenTime;

  /**
   * 请求结束时间
   */
  private LocalDateTime finishTime;

  /**
   * 第一个token消耗时长
   */
  private Long firstTokenCostTime;

  /**
   * 输出消耗时长
   */
  private Long outputCostTime;

  /**
   * 总消耗时长
   */
  private Long totalCostTime;

  /**
   * 平均Token输出速度
   */
  private Double avgTokenOutputSpeed;

  /**
   * 记录响应
   */
  public void record(ChatResponse response) {
    this.firstToken();
    AiResponseMessage aiResponseMessage = getAiResponseMessage(response);
    if (StringisEmpty(aiResponseMessage.getReasoning()) == false) {
      this.getReasoning().append(aiResponseMessage.getReasoning());
    }
    if (StringisEmpty(aiResponseMessage.getContent()) == false) {
      this.getContent().append(aiResponseMessage.getContent());
    }
    if (aiResponseMessage.getPromptTokens() != null) {
      this.setPromptTokens(aiResponseMessage.getPromptTokens());
    }
    if (aiResponseMessage.getCompletionTokens() != null) {
      this.setCompletionTokens(aiResponseMessage.getCompletionTokens());
    }
    if (aiResponseMessage.getTotalTokens() != null) {
      this.setTotalTokens(aiResponseMessage.getTotalTokens());
    }
  }

  /**
   * 判断字符串是否为空
   */
  public boolean StringisEmpty(String str) {
    return str == null || str.isEmpty();
  }

  private AiResponseMessage getAiResponseMessage(ChatResponse response) {

    AiResponseMessage aiResponseMessage = new AiResponseMessage();

    ChatResponseMetadata metadata = response.getMetadata();
    if (metadata != null) {
      Usage usage = metadata.getUsage();
      if (usage != null) {
        aiResponseMessage.setPromptTokens(usage.getPromptTokens());
        aiResponseMessage.setCompletionTokens(usage.getCompletionTokens());
        aiResponseMessage.setTotalTokens(usage.getTotalTokens());
      }
    }

    if (response.getResult() != null) {
      AssistantMessage output = response.getResult().getOutput();
      if (output != null) {
        aiResponseMessage.setReasoning((String) output.getMetadata().get("reasoningContent"));
        aiResponseMessage.setContent(output.getText());
      }
    }

    return aiResponseMessage;
  }

  /**
   * 开始统计
   */
  public void start(AiRequestMessageBO msg) {
    this.requestTime = LocalDateTime.now();
    this.model = msg.getModel();
    this.reasoningEffort = msg.getReasoningEffort();
    this.conversationId = msg.getConversationId();
  }

  /**
   * 记录第一个Token时间
   */
  public void firstToken() {
    if (this.firstTokenTime == null) {
      this.firstTokenTime = LocalDateTime.now();
      if (this.requestTime != null) {
        this.firstTokenCostTime = Duration.between(this.requestTime, this.firstTokenTime).toMillis();
      }
    }
  }

  /**
   * 结束统计
   */
  public void calc() {
    this.finishTime = LocalDateTime.now();
    if (this.requestTime != null) {
      // 总消耗时长
      this.totalCostTime = Duration.between(this.requestTime, this.finishTime).toMillis();
    }
    if (this.firstTokenTime != null) {
      // 输出消耗时长
      this.outputCostTime = Duration.between(this.firstTokenTime, this.finishTime).toMillis();
      // 平均Token输出速度
      this.avgTokenOutputSpeed = this.getTokensPerSecond();
    }
  }

  /**
   * 获取平均Token输出速度，单位：Token/s
   */
  private Double getTokensPerSecond() {
    if (this.completionTokens == null || this.completionTokens <= 0) {
      return 0D;
    }
    if (this.outputCostTime == null || this.outputCostTime <= 0) {
      return 0D;
    }
    return this.completionTokens * 1000D / this.outputCostTime;
  }

  public void printResult() {
    System.out.println("====================================");
    System.out.println("完成");
    System.out.println("====================================");
    System.out.println("reasoning: ");
    System.out.println(this.getReasoning().toString());
    System.out.println("====================================");
    System.out.println("content: ");
    System.out.println(this.getContent().toString());
    System.out.println("====================================");
    System.out.println("promptTokens: " + this.getPromptTokens());
    System.out.println("completionTokens: " + this.getCompletionTokens());
    System.out.println("totalTokens: " + this.getTotalTokens());
    System.out.println("====================================");
    System.out.println("model: " + this.getModel());
    System.out.println("reasoningEffort: " + this.getReasoningEffort());
    System.out.println("conversationId: " + this.getConversationId());
    System.out.println("requestTime: " + this.getRequestTime());
    System.out.println("firstTokenTime: " + this.getFirstTokenTime());
    System.out.println("finishTime: " + this.getFinishTime());
    System.out.println("====================================");
    System.out.println("firstTokenCostTime: " + this.getFirstTokenCostTime());
    System.out.println("outputCostTime: " + this.getOutputCostTime());
    System.out.println("totalCostTime: " + this.getTotalCostTime());
    System.out.println("avgTokenOutputSpeed: " + this.getAvgTokenOutputSpeed());
    System.out.println("====================================");
  }

}
