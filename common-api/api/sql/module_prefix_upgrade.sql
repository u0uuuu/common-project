-- 旧库请先执行 permission_table_upgrade.sql 完成功能权限表改名。
-- 发布新版前执行，可重复运行。保留菜单 ID、操作名、角色关联和历史日志。
-- 升级完成后重新登录，刷新会话中的菜单和权限。
START TRANSACTION;

-- 登录时按模块名拼接接口和页面权限码，仅转换指定模块。
UPDATE sysbase_permission_function
SET module = SUBSTRING(module, 4)
WHERE module IN ('SysAuth', 'SysLogin', 'SysFile', 'SysCategoryTitle', 'SysCategoryContent',
                 'SysTagTitle', 'SysTagContent', 'SysLoginLog', 'SysOperateLog',
                 'SysUser', 'SysRole', 'SysPost', 'SysDept', 'SysDictTitle', 'SysDictContent');

-- 字段授权和脱敏规则使用相同的模块名。
UPDATE sysbase_permission_field
SET module = SUBSTRING(module, 4)
WHERE module IN ('SysAuth', 'SysLogin', 'SysFile', 'SysCategoryTitle', 'SysCategoryContent',
                 'SysTagTitle', 'SysTagContent', 'SysLoginLog', 'SysOperateLog',
                 'SysUser', 'SysRole', 'SysPost', 'SysDept', 'SysDictTitle', 'SysDictContent');

COMMIT;
