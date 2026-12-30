-- 仅旧库停服升级时执行一次，先于 permission_name_upgrade.sql 和其他引用新表的脚本。
-- 请确认当前数据库正确且新表名未被占用。MySQL 表改名会隐式提交。
-- 原表数据、主键和索引保持不变，无需重建角色和套餐关联。
RENAME TABLE sysbase_permission_module TO sysbase_permission_function;
