-- 旧库请先执行 permission_table_upgrade.sql 完成功能权限表改名。
-- 发布新版前执行，可重复运行。保留权限 ID 和角色关联，升级后重新登录。
START TRANSACTION;

-- 同步菜单名称和页面路径，保留自定义名称。
UPDATE sysbase_permission_function
SET name = CASE WHEN name = '模块权限' THEN '功能权限' ELSE name END,
    route = CASE WHEN route = '/permission/module' THEN '/permission/function' ELSE route END
WHERE module IN ('SysModulePermission', 'FunctionPermission') OR route = '/permission/module';

-- 登录时使用模块名生成操作权限码。
UPDATE sysbase_permission_function
SET module = CASE module
    WHEN 'SysModulePermission' THEN 'FunctionPermission'
    WHEN 'SysFieldPermission' THEN 'FieldPermission'
END
WHERE module IN ('SysModulePermission', 'SysFieldPermission');

-- 字段授权和脱敏规则也按模块名匹配。
UPDATE sysbase_permission_field
SET module = CASE module
    WHEN 'SysModulePermission' THEN 'FunctionPermission'
    WHEN 'SysFieldPermission' THEN 'FieldPermission'
END
WHERE module IN ('SysModulePermission', 'SysFieldPermission');

COMMIT;
