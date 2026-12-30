package com.g00d.api.sysextend.ai.apikey.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.entity.BaseEntity;
import com.g00d.api.sysextend.ai.apikey.model.vo.AiApikeyVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-AI密钥
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = AiApikeyVO.class)
@TableName("ai_apikey")
public class AiApikeyEntity extends BaseEntity {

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

    /**
     * 租户id
     */
    @JsonSerialize(using = ToStringSerializer.class)
    private Long tenantId;
    // ======================================================

}
