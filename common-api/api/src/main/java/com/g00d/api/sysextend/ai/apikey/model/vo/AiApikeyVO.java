package com.g00d.api.sysextend.ai.apikey.model.vo;

import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.vo.BaseVO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 视图类-AI密钥
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class AiApikeyVO extends BaseVO {

    // ======================================================
    // 业务字段

    /**
     * 名称
     */
    private String name;

    /**
     * 厂商Id
     */
    @JsonSerialize(using = ToStringSerializer.class)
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

    /**
     * 厂商名称
     */
    private String providerName;

    // ======================================================
    // 附加字段


    // ======================================================

}
