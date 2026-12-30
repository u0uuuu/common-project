package com.g00d.api.sysextend.ai.apikey.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-AI密钥
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class AiApikeyQO extends BaseQuery {

    // ======================================================
    // 业务字段

    /**
     * 名称
     */
    private String name;

    /**
     * 厂商Id
     */
    private Long providerId;

    /**
     * API密钥
     */
    private String apiKey;

    /**
     * 排序
     */
    private Integer sort;

    /**
     * 默认
     */
    private Integer defaultFlag;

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
