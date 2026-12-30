package com.g00d.api.sysbase.modules.saas.tenant.model.dto;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.modules.saas.tenant.model.entity.SaasTenantEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 业务类-创建Saas租户
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SaasTenantEntity.class)
public class SaasTenantCreateDTO {

    // ======================================================
    // 业务字段

    /**
     * Saas租户名称
     */
    private String name;

    /**
     * Saas租户编码
     */
    private String code;

    /**
     * 联系人
     */
    private String contactName;

    /**
     * 联系电话
     */
    private String contactPhone;

    /**
     * 联系邮箱
     */
    private String contactEmail;

    /**
     * Logo文件
     */
    private String logo;

    /**
     * 企业名称
     */
    private String companyName;

    /**
     * 企业简称
     */
    private String companyShortName;

    /**
     * 社会信用代码
     */
    private String creditCode;

    /**
     * 过期时间
     */
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime expireTime;

    /**
     * 状态
     */
    private Integer status;

    /**
     * 停用原因
     */
    private String reason;

    /**
     * Saas套餐
     */
    @JsonSerialize(using = ToStringSerializer.class)
    private Long planId;

    // ======================================================
    // 关联字段

    // ======================================================
    // 附加字段

    // ======================================================

}
