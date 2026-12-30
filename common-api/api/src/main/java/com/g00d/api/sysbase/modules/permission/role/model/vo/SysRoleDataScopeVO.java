package com.g00d.api.sysbase.modules.permission.role.model.vo;

import java.util.List;

import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 角色数据范围VO
 */

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class SysRoleDataScopeVO {

  /**
   * 角色id
   */
  @JsonSerialize(using = ToStringSerializer.class)
  private Long roleId;

  /**
   * 数据范围
   */
  private String dataScope;

  /**
   * 部门id列表
   */
  @JsonSerialize(contentUsing = ToStringSerializer.class)
  private List<Long> deptIds;

}
