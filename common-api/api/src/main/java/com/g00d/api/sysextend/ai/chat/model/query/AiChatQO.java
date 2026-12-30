package com.g00d.api.sysextend.ai.chat.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-AI对话
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class AiChatQO extends BaseQuery {

    // ======================================================
    // 业务字段

    /**
     * 角色
     */
    private String role = "";

    /**
     * 内容
     */
    private String content = "";

    /**
     * 模型推理内容
     */
    private String reasoning = "";

    // ======================================================
    // 关联字段

    /**
     * 会话id
     */
    private Long conversationId;

    // ======================================================
    // 附加字段

    // ======================================================

}
