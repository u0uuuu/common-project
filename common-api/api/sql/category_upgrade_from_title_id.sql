-- 仅适用于已执行第一版 category.sql 且仍以 title_id 关联的数据库。
-- 新建环境直接使用最新 category.sql。升级前备份两个表并暂停分类写入。
RENAME TABLE sysbase_sys_category_title TO sysbase_category_title,
             sysbase_sys_category_content TO sysbase_category_content;

ALTER TABLE sysbase_category_title
    ADD COLUMN icon VARCHAR(128) DEFAULT NULL AFTER code;

ALTER TABLE sysbase_category_content
    ADD COLUMN icon VARCHAR(128) DEFAULT NULL AFTER code,
    ADD COLUMN title_code VARCHAR(64) NULL AFTER title_id,
    ADD COLUMN parent_id BIGINT NOT NULL DEFAULT 0 COMMENT '上级分类内容，0 为顶级' AFTER title_code,
    ADD KEY idx_parent (tenant_id, parent_id);

-- 按原租户和标题主键回填，保留内容自身的主键与编码。
UPDATE sysbase_category_content AS c
JOIN sysbase_category_title AS t ON t.tenant_id = c.tenant_id AND t.id = c.title_id
SET c.title_code = t.code;

-- 新约束建立成功后再移除原关联。标题编码修改时由 InnoDB 同步更新内容。
ALTER TABLE sysbase_category_content
    MODIFY COLUMN title_code VARCHAR(64) NOT NULL,
    ADD UNIQUE KEY uk_title_name (tenant_id, title_code, name),
    ADD UNIQUE KEY uk_title_code (tenant_id, title_code, code),
    ADD KEY idx_title_sort (tenant_id, title_code, sort, id),
    ADD CONSTRAINT fk_category_title_code FOREIGN KEY (tenant_id, title_code)
        REFERENCES sysbase_category_title (tenant_id, code) ON UPDATE CASCADE ON DELETE RESTRICT;

ALTER TABLE sysbase_category_content DROP FOREIGN KEY fk_category_title;
ALTER TABLE sysbase_category_content
    DROP INDEX uk_name, DROP INDEX uk_code, DROP INDEX idx_sort,
    DROP COLUMN title_id;
ALTER TABLE sysbase_category_title DROP INDEX uk_tenant_id;
