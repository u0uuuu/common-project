-- 旧库请先执行 permission_table_upgrade.sql 完成功能权限表改名。
-- 仅适用于已执行旧版 tag.sql 的 MySQL 5.7 数据库，首次安装直接使用新版 tag.sql。
-- 同一个 ALTER 内替换外键，保留所有标签、主键、父子关系和唯一索引。
ALTER TABLE sysbase_sys_tag_content
    DROP FOREIGN KEY fk_tag_category,
    CHANGE COLUMN category_code title_code VARCHAR(64) NOT NULL,
    ADD CONSTRAINT fk_tag_title FOREIGN KEY (tenant_id, title_code)
        REFERENCES sysbase_sys_tag_category (tenant_id, code) ON UPDATE CASCADE ON DELETE RESTRICT;

-- InnoDB 同步更新外键所引用的表名。
RENAME TABLE sysbase_sys_tag_category TO sysbase_tag_title,
             sysbase_sys_tag_content TO sysbase_tag_content;

-- 原地更新模块标识和入口，已有菜单主键和授权关联保持不变。
UPDATE sysbase_permission_function
SET module = 'TagTitle', route = IF(route = '/tag/category', '/tag/title', route), update_time = NOW()
WHERE module IN ('SysTagCategory', 'TagCategory');
