package com.g00d.api.sysextend.ai.chat.model.dto;

import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AiRequestMessageBO {

  /**
   * 会话id
   */
  @JsonSerialize(using = ToStringSerializer.class)
  private Long conversationId;

  /**
   * 模型名称
   */
  private String model;

  /**
   * 推理努力程度
   */
  private String reasoningEffort;

  /**
   * 提示词
   */
  private String prompt;
}
