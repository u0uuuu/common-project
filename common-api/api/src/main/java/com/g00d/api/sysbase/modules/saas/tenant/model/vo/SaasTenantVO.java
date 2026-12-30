package com.g00d.api.sysbase.modules.saas.tenant.model.vo;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.vo.BaseVO;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldInfo;
import com.g00d.api.sysbase.modules.permission.field.annotation.SysFieldPermission;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 视图类-Saas租户
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@SysFieldPermission(value = "SaasTenant", desc = "Saas租户管理")
public class SaasTenantVO extends BaseVO {

    // ======================================================
    // 业务字段

    /**
     * Saas租户名称
     */
    @FieldInfo("Saas租户名称")
    private String name;

    /**
     * Saas租户编码
     */
    @FieldInfo("Saas租户编码")
    private String code;

    /**
     * 联系人
     */
    @FieldInfo("联系人")
    private String contactName;

    /**
     * 联系电话
     */
    @FieldInfo("联系电话")
    private String contactPhone;

    /**
     * 联系邮箱
     */
    @FieldInfo("联系邮箱")
    private String contactEmail;

    /**
     * Logo
     */
    @FieldInfo("Logo")
    private String logo;

    /**
     * 企业名称
     */
    @FieldInfo("企业名称")
    private String companyName;

    /**
     * 企业简称
     */
    @FieldInfo("企业简称")
    private String companyShortName;

    /**
     * 社会信用代码
     */
    @FieldInfo("社会信用代码")
    private String creditCode;

    /**
     * 过期时间
     */
    @FieldInfo("过期时间")
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime expireTime;

    /**
     * 状态
     */
    @FieldInfo("状态")
    private Integer status;

    /**
     * 停用原因
     */
    @FieldInfo("停用原因")
    private String reason;

    /**
     * Saas套餐
     */
    @FieldInfo("Saas套餐")
    @JsonSerialize(using = ToStringSerializer.class)
    private Long planId;

    // ======================================================
    // 关联字段

    // ======================================================
    // 附加字段


    // ======================================================

}
