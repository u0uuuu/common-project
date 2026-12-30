package com.g00d.api.sysbase.modules.auth.context;

import java.util.HashSet;
import java.util.Map;
import java.util.Set;
import com.g00d.api.sysbase.modules.auth.model.vo.SysAuthVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.Data;
import lombok.EqualsAndHashCode;

/**
 * 认证权限上下文业务对象
 */

@Data
@AutoMapper(target = SysAuthVO.class)
@EqualsAndHashCode(callSuper = true)
public class SysAuthContext extends SysAuthVO {

  // ======================================================================
  // 当前请求上下文

  /**
   * 当前请求跟踪ID
   */
  private Long traceId;

  /**
   * 当前请求模块
   */
  private String module;

  /**
   * 当前请求所需的权限码
   */
  private String permissionKey;

  /**
   * 当前权限码可访问的部门id列表
   */
  private Set<Long> deptIds;

  /**
   * 当前请求模块的字段权限, key为字段名，value为字段权限上下文
   */
  private Map<String, SysFieldPermissionContext> fieldPermission;

  /**
   * 通用模块的字段权限, key为字段名，value为字段权限上下文
   */
  private Map<String, SysFieldPermissionContext> commonFieldPermission;

  // ======================================================================
  // 权限信息

  /**
   * API权限Map, key为权限码，value为角色id列表
   */
  private Map<String, Set<Long>> apiPermissions;

  /**
   * 角色Map, key为角色ID，value为角色上下文
   */
  private Map<Long, SysRoleContext> roles;

  // ======================================================================
  // 方法

  /**
   * 设置当前请求所需的权限码
   */
  public void setPermissionKey(String permissionKey) {
    this.permissionKey = permissionKey;

    // 初始化可访问的部门id列表
    deptIds = new HashSet<>();

    Set<Long> roleIds = apiPermissions.get(permissionKey);
    if (roleIds != null) {
      for (Long roleId : roleIds) {
        SysRoleContext roleContext = roles.get(roleId);
        if (roleContext != null) {
          deptIds.addAll(roleContext.getDeptIds());
        }
      }
    }

  }

  public void setModule(String module) {
    this.module = module;

    Map<String, Map<String, SysFieldPermissionContext>> fieldPermissions = getFieldPermissions();
    if (fieldPermissions == null) {
      return;
    }
    // 当前请求模块的字段权限
    fieldPermission = fieldPermissions.get(module);

    // 通用字段权限
    commonFieldPermission = fieldPermissions.get("*");
  }
  // ======================================================================
}
