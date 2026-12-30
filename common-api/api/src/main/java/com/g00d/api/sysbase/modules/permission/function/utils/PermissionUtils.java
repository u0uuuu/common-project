package com.g00d.api.sysbase.modules.permission.function.utils;

import com.baomidou.mybatisplus.core.toolkit.StringUtils;
import com.g00d.api.sysbase.modules.auth.context.RequestContext;
import cn.dev33.satoken.stp.StpUtil;

public class PermissionUtils {

  /**
   * 获取权限Key
   */
  private static String getPermissionKey(String moduleName, String permission) {
    if (StringUtils.isBlank(moduleName) || StringUtils.isBlank(permission)) {
      return null;
    }
    return "api:" + moduleName + ":" + permission;
  }

  /**
   * 检查权限
   */
  public static void checkPermission(boolean needCheckPermission, String moduleName, String permission) {

    // 检查是否需要检查权限
    if (!needCheckPermission) {
      return;
    }

    // 设置请求上下文中的模块名称
    RequestContext.get().setModule(moduleName);

    // 检查模块名称和权限是否为空，为空则不需要检查权限
    if (StringUtils.isBlank(moduleName) || StringUtils.isBlank(permission)) {
      return;
    }

    // 获取权限Key
    String permissionKey = getPermissionKey(moduleName, permission);

    // 设置请求上下文的权限名称
    RequestContext.get().setPermissionKey(permissionKey);

    // 检查权限
    StpUtil.checkPermission(permissionKey);
  }

}
