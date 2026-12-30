package com.g00d.api.sysbase.modules.permission.role.model.vo;

import java.util.List;

import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

/**
 * 角色权限VO
 */

@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public class SysRolePermissionVO {
  /**
   * 角色id
   */
  @JsonSerialize(using = ToStringSerializer.class)
  private Long roleId;

  /**
   * 权限id列表
   */
  @JsonSerialize(contentUsing = ToStringSerializer.class)
  private List<Long> permissionIds;
}
