package com.g00d.api.sysextend.ai.chat.model.dto;

import com.g00d.api.sysextend.ai.chat.model.entity.AiChatEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 业务类-创建AI对话
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = AiChatEntity.class)
public class AiChatCreateDTO {

    // ======================================================
    // 业务字段

    /**
     * 名称
     */
    private String name;

    // ======================================================
    // 关联字段

    // ======================================================
    // 附加字段

    // ======================================================

}
