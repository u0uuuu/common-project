package com.g00d.api.sysextend.ai.provider.model.dto;

import com.g00d.api.sysextend.ai.provider.model.entity.AiProviderEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 业务类-创建AI厂商
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = AiProviderEntity.class)
public class AiProviderCreateDTO {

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
     * API地址
     */
    private String apiUrl;

    /**
     * 协议
     */
    private String protocol;

    /**
     * 类型: 本地、云端
     */
    private String type;

    /**
     * 官网
     */
    private String website;

    /**
     * Logo
     */
    private String logo;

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
