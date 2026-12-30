CREATE TABLE sysbase_sys_category_title (
    id BIGINT NOT NULL,
    tenant_id BIGINT NOT NULL,
    name VARCHAR(64) NOT NULL,
    code VARCHAR(64) NOT NULL,
    icon VARCHAR(128) DEFAULT NULL,
    sort INT NOT NULL DEFAULT 0,
    status TINYINT NOT NULL DEFAULT 1,
    remark VARCHAR(255) DEFAULT NULL,
    create_by BIGINT DEFAULT NULL,
    create_time DATETIME DEFAULT NULL,
    update_by BIGINT DEFAULT NULL,
    update_time DATETIME DEFAULT NULL,
    deleted TINYINT NOT NULL DEFAULT 0,
    PRIMARY KEY (id),
    UNIQUE KEY uk_name (tenant_id, name),
    UNIQUE KEY uk_code (tenant_id, code),
    KEY idx_sort (tenant_id, sort, id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='分类标题';

CREATE TABLE sysbase_sys_category_content (
    id BIGINT NOT NULL,
    tenant_id BIGINT NOT NULL,
    title_code VARCHAR(64) NOT NULL,
    parent_id BIGINT NOT NULL DEFAULT 0 COMMENT '上级分类内容，0 为顶级',
    KEY idx_parent (tenant_id, parent_id),
    name VARCHAR(64) NOT NULL,
    code VARCHAR(64) NOT NULL,
    icon VARCHAR(128) DEFAULT NULL,
    sort INT NOT NULL DEFAULT 0,
    status TINYINT NOT NULL DEFAULT 1,
    remark VARCHAR(255) DEFAULT NULL,
    create_by BIGINT DEFAULT NULL,
    create_time DATETIME DEFAULT NULL,
    update_by BIGINT DEFAULT NULL,
    update_time DATETIME DEFAULT NULL,
    deleted TINYINT NOT NULL DEFAULT 0,
    PRIMARY KEY (id),
    UNIQUE KEY uk_name (tenant_id, title_code, name),
    UNIQUE KEY uk_code (tenant_id, title_code, code),
    KEY idx_sort (tenant_id, title_code, sort, id),
    CONSTRAINT fk_category_title FOREIGN KEY (tenant_id, title_code)
        REFERENCES sysbase_sys_category_title (tenant_id, code) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='分类内容';
