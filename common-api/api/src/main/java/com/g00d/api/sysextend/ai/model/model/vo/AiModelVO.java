package com.g00d.api.sysextend.ai.model.model.vo;

import com.g00d.api.sysbase.common.model.vo.BaseVO;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.vo.ISortable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 视图类-AI模型
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class AiModelVO extends BaseVO implements ISortable {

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
     * 排序
     */
    private Integer sort;

    /**
     * 厂商Id
     */
    @JsonSerialize(using = ToStringSerializer.class)
    private Long providerId;

    /**
     * 最大Token
     */
    private Integer maxToken;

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
