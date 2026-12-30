package com.g00d.api.sysextend.ai.conversation.model.dto;

import com.g00d.api.sysextend.ai.conversation.model.entity.AiConversationEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 业务类-创建AI会话
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = AiConversationEntity.class)
public class AiConversationCreateDTO {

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

    // ======================================================

}
