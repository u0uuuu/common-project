-- 旧库请先执行 permission_table_upgrade.sql 完成功能权限表改名。
-- 与 Saas 模块代码同步上线。执行前检查新路径和模块名是否已被其他菜单占用。
-- 保留菜单主键、角色关联和套餐关联，避免重新授权。迁移后请重新登录以加载新权限。
START TRANSACTION;

-- 区分原先共用 /tenant 路径的目录和页面，保留自定义菜单名称。
UPDATE sysbase_permission_function
SET route = '/saas',
    name = CASE WHEN name IN ('租户', '租户管理') THEN 'Saas管理' ELSE name END
WHERE type = 'Dir' AND route = '/tenant';

UPDATE sysbase_permission_function
SET route = '/saas/tenant'
WHERE type = 'Page' AND route IN ('/tenant', '/tenant/');

UPDATE sysbase_permission_function
SET route = '/saas/plan'
WHERE type = 'Page' AND route IN ('/tenant/plan', '/tenant/plan/');

-- 登录时按模块和操作拼接 api、view 权限码，permission 列中的操作名保持不变。
UPDATE sysbase_permission_function
SET name = CASE
        WHEN name = '租户' THEN 'Saas租户'
        WHEN name = '租户管理' THEN 'Saas租户管理'
        ELSE name END,
    module = 'SaasTenant'
WHERE module = 'SysTenant';

UPDATE sysbase_permission_function
SET name = CASE
        WHEN name IN ('租户套餐', '套餐') THEN 'Saas套餐'
        WHEN name IN ('租户套餐管理', '套餐管理') THEN 'Saas套餐管理'
        ELSE name END,
    module = 'SaasPlan'
WHERE module = 'SysTenantPlan';

-- 同步字段权限的模块键，保留字段名、授权对象和脱敏策略。
UPDATE sysbase_permission_field SET module = 'SaasTenant' WHERE module = 'SysTenant';
UPDATE sysbase_permission_field SET module = 'SaasPlan' WHERE module = 'SysTenantPlan';

COMMIT;
