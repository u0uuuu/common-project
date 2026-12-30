package com.g00d.api.sysbase.modules.saas.tenant.model.entity;

import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.TableName;
import com.g00d.api.sysbase.common.model.entity.BaseEntity;
import com.g00d.api.sysbase.modules.saas.tenant.model.vo.SaasTenantVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-Saas租户
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SaasTenantVO.class)
@TableName("sysbase_saas_tenant")
public class SaasTenantEntity extends BaseEntity {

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
     * Logo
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
    private Long planId;

    // ======================================================
    // 关联字段

    // ======================================================
    // 附加字段

    // ======================================================

}
