package com.g00d.api.sysextend.ai.chat.model.entity;

import java.time.LocalDateTime;

import com.baomidou.mybatisplus.annotation.TableName;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.entity.BaseEntity;
import com.g00d.api.sysextend.ai.chat.model.vo.AiChatVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

/**
 * 实体类-AI对话
 */

@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = AiChatVO.class)
@TableName("ai_chat")
public class AiChatEntity extends BaseEntity {

    // ======================================================
    // 业务字段

    /**
     * 角色
     */
    private String role;

    /**
     * 内容
     */
    private String content;

    /**
     * 模型推理内容
     */
    private String reasoning;

    /**
     * 提示词消耗的token
     */
    private Integer promptTokens;

    /**
     * 补全词消耗的token
     */
    private Integer completionTokens;

    /**
     * 总消耗的token
     */
    private Integer totalTokens;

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

    // ======================================================
    // 关联字段

    /**
     * 用户消息id
     */
    private Long userMessageId;

    /**
     * 会话id
     */
    private Long conversationId;

    // ======================================================
    // 附加字段

    /**
     * 租户id
     */
    @JsonSerialize(using = ToStringSerializer.class)
    private Long tenantId;
    // ======================================================

}
