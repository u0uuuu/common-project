package com.g00d.api.sysbase.modules.saas.plan.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.g00d.api.sysbase.common.model.entity.BaseEntity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-Saas套餐-权限
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@TableName("sysbase_saas_plan_permission")
public class SaasPlanPermissionEntity extends BaseEntity {

  // ======================================================
  // 业务字段

  /**
   * Saas套餐id
   */
  private Long tenantPlanId;

  /**
   * 权限id
   */
  private Long permissionId;
  // ======================================================

}
