CREATE TABLE IF NOT EXISTS sysbase_storage_provider (
    id BIGINT NOT NULL COMMENT '主键',
    tenant_id BIGINT NOT NULL COMMENT '租户ID',
    name VARCHAR(100) NOT NULL COMMENT '存储位置名称',
    code VARCHAR(64) NOT NULL COMMENT '存储位置编码',
    type VARCHAR(16) NOT NULL COMMENT '存储类型 LOCAL、S3',
    endpoint VARCHAR(512) DEFAULT NULL COMMENT '服务端点',
    access_key VARCHAR(256) DEFAULT NULL COMMENT '访问密钥ID',
    secret_key VARCHAR(512) DEFAULT NULL COMMENT '访问密钥',
    bucket VARCHAR(128) DEFAULT NULL COMMENT '存储桶名称',
    region VARCHAR(128) DEFAULT NULL COMMENT '存储区域',
    path_style TINYINT(1) NOT NULL DEFAULT 0 COMMENT '路径访问模式',
    base_path VARCHAR(512) DEFAULT NULL COMMENT '基础路径',
    sort INT NOT NULL DEFAULT 0 COMMENT '排序',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态 0停用 1启用',
    remark VARCHAR(500) DEFAULT NULL COMMENT '备注',
    create_by BIGINT DEFAULT NULL COMMENT '创建人',
    create_time DATETIME DEFAULT NULL COMMENT '创建时间',
    update_by BIGINT DEFAULT NULL COMMENT '更新人',
    update_time DATETIME DEFAULT NULL COMMENT '更新时间',
    deleted TINYINT NOT NULL DEFAULT 0 COMMENT '删除标记',
    PRIMARY KEY (id),
    UNIQUE KEY uk_storage_provider_code (tenant_id, code),
    UNIQUE KEY uk_storage_provider_name (tenant_id, name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='存储位置';

CREATE TABLE IF NOT EXISTS sysbase_storage_policy (
    id BIGINT NOT NULL COMMENT '主键',
    tenant_id BIGINT NOT NULL COMMENT '租户ID',
    name VARCHAR(100) NOT NULL COMMENT '策略名称',
    code VARCHAR(64) NOT NULL COMMENT '策略编码',
    storage_provider_id BIGINT NOT NULL COMMENT '存储位置ID',
    path_template VARCHAR(512) NOT NULL COMMENT '路径模板',
    max_file_size BIGINT NOT NULL COMMENT '单文件最大字节数',
    allowed_extensions VARCHAR(1024) DEFAULT NULL COMMENT '允许的扩展名集合',
    sort INT NOT NULL DEFAULT 0 COMMENT '排序',
    remark VARCHAR(500) DEFAULT NULL COMMENT '备注',
    create_by BIGINT DEFAULT NULL COMMENT '创建人',
    create_time DATETIME DEFAULT NULL COMMENT '创建时间',
    update_by BIGINT DEFAULT NULL COMMENT '更新人',
    update_time DATETIME DEFAULT NULL COMMENT '更新时间',
    deleted TINYINT NOT NULL DEFAULT 0 COMMENT '删除标记',
    PRIMARY KEY (id),
    UNIQUE KEY uk_storage_policy_code (tenant_id, code),
    UNIQUE KEY uk_storage_policy_name (tenant_id, name),
    CONSTRAINT fk_storage_policy_provider FOREIGN KEY (storage_provider_id)
        REFERENCES sysbase_storage_provider (id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='存储策略';

-- 在系统管理下登记页面，已有同模块或同路由的菜单保持原样。
INSERT INTO sysbase_permission_function
    (parent_id, name, icon, type, module, route, sort, cache, visible,
     enter_animate, leave_animate, show_animate, create_time, update_time, status, deleted)
SELECT d.id, p.name, p.icon, 'Page', p.module, p.route,
       (SELECT COALESCE(MAX(m.sort), 0) FROM sysbase_permission_function m WHERE m.parent_id = d.id) + p.seq,
       0, 1, d.enter_animate, d.leave_animate, d.show_animate, NOW(), NOW(), 1, 0
FROM sysbase_permission_function d
CROSS JOIN (
    SELECT '存储位置' name, 'lucide:hard-drive' icon, 'StorageProvider' module, '/storage/provider' route, 1 seq
    UNION ALL SELECT '存储策略', 'lucide:folder-cog', 'StoragePolicy', '/storage/policy', 2
) p
WHERE d.type = 'Dir' AND d.route = '/system' AND d.status = 1 AND COALESCE(d.deleted, 0) = 0
  AND NOT EXISTS (SELECT 1 FROM sysbase_permission_function f WHERE f.route = p.route OR f.module = p.module);
