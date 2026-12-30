package com.g00d.api.sysextend.ai.conversation.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.entity.BaseEntity;
import com.g00d.api.sysextend.ai.conversation.model.vo.AiConversationVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-AI会话
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = AiConversationVO.class)
@TableName("ai_conversation")
public class AiConversationEntity extends BaseEntity {

    // ======================================================
    // 业务字段

    /**
     * 标题
     */
    private String title;

    /**
     * 应用id
     */
    private Long appId;

    // ======================================================
    // 关联字段

    // ======================================================
    // 附加字段

    /**
     * 租户id
     */
    @JsonSerialize(using = ToStringSerializer.class)
    private Long tenantId;
    // ======================================================

}
