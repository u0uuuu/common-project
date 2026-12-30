package com.g00d.api.sysbase.modules.auth.context;

import java.util.Set;
import lombok.Data;

/**
 * 角色上下文
 */
@Data
public class SysRoleContext {
  /**
   * 角色可访问的部门ID列表
   */
  private Set<Long> deptIds;
}
