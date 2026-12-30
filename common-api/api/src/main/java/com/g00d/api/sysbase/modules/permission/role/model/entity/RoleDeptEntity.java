package com.g00d.api.sysbase.modules.permission.role.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.g00d.api.sysbase.common.model.entity.BaseEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 角色-可访问部门关联表
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@TableName("sysbase_permission_role_dept")
public class RoleDeptEntity extends BaseEntity {

  /**
   * 角色id
   */
  private Long roleId;

  /**
   * 部门id
   */
  private Long deptId;

}
