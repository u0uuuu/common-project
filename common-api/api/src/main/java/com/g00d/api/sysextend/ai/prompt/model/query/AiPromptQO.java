package com.g00d.api.sysextend.ai.prompt.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-AI提示词
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class AiPromptQO extends BaseQuery {

    // ======================================================
    // 业务字段

    /**
     * 名称
     */
    private String name;

    /**
     * 编码
     */
    private String code;

    /**
     * 分类id
     */
    private Long categoryId;

    /**
     * 类型
     */
    private String type;

    /**
     * 内容
     */
    private String content;

    /**
     * 描述
     */
    private String description;

    /**
     * 状态
     */
    private Integer status;

    /**
     * 备注
     */
    private String remark;

    // ======================================================
    // 关联字段

    // ======================================================
    // 附加字段

    // ======================================================

}
