-- 旧库请先执行 permission_table_upgrade.sql 完成功能权限表改名。
-- 旧版字典库升级时停服执行一次。MySQL 的 RENAME TABLE 会隐式提交。
-- 保留主键、dict_code 和已有数据，两个表名在同一语句中切换。
RENAME TABLE sysbase_sys_dict TO sysbase_system_dict_title,
             sysbase_sys_dict_item TO sysbase_system_dict_content;

START TRANSACTION;

-- 登录时按模块标识和操作名拼接 api/view 权限码，保留操作名及角色、套餐关联的菜单 ID。
UPDATE sysbase_permission_function
SET module = CASE module
        WHEN 'SysDict' THEN 'DictTitle'
        WHEN 'SysDictItem' THEN 'DictContent'
        ELSE module END,
    route = CASE
        WHEN route = '/system/dict' THEN '/system/dict/title'
        WHEN route = '/system/dict/item' OR route LIKE '/system/dict/item/%'
            THEN CONCAT('/system/dict/content', SUBSTRING(route, CHAR_LENGTH('/system/dict/item') + 1))
        ELSE route END,
    name = CASE name
        WHEN '字典' THEN '字典标题'
        WHEN '字典管理' THEN '字典标题管理'
        ELSE REPLACE(name, '字典项', '字典内容') END,
    update_time = NOW()
WHERE module IN ('SysDict', 'SysDictItem')
   OR route IN ('/system/dict', '/system/dict/item')
   OR route LIKE '/system/dict/item/%';

-- 字段权限按模块名匹配，沿用已有的字段、策略和适用范围。
UPDATE sysbase_permission_field
SET module = IF(module = 'SysDict', 'DictTitle', 'DictContent'),
    update_time = NOW()
WHERE module IN ('SysDict', 'SysDictItem');

COMMIT;
