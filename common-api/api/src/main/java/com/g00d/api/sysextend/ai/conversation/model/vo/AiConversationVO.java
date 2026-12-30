package com.g00d.api.sysextend.ai.conversation.model.vo;

import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.vo.BaseVO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 视图类-AI会话
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class AiConversationVO extends BaseVO {

    // ======================================================
    // 业务字段

    /**
     * 标题
     */
    private String title;

    /**
     * 应用id
     */
    @JsonSerialize(using = ToStringSerializer.class)
    private Long appId;

    // ======================================================
    // 关联字段

    /**
     * 应用名称
     */
    private String appName;

    // ======================================================
    // 附加字段

    // ======================================================

}
