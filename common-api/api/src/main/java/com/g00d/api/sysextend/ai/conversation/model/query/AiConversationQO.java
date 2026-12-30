package com.g00d.api.sysextend.ai.conversation.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-AI会话
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class AiConversationQO extends BaseQuery {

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
