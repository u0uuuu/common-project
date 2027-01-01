-- MySQL 5.7 旧库升级。暂停存储模块写入后执行一次，新库直接执行 storage.sql。
-- DDL 会隐式提交，执行前确认新表名尚未使用。旧库缺少备注时，改名后再执行 storage_upgrade_remark.sql。
SET SESSION lock_wait_timeout = 10;
SET SESSION innodb_lock_wait_timeout = 10;

-- 原地保留主键及所有业务数据，同步修改索引和注释。
ALTER TABLE sysbase_storage_config
    RENAME TO sysbase_storage_provider,
    RENAME INDEX uk_storage_config_name TO uk_storage_provider_name,
    RENAME INDEX uk_storage_config_code TO uk_storage_provider_code,
    MODIFY COLUMN name VARCHAR(100) NOT NULL COMMENT '存储位置名称',
    MODIFY COLUMN code VARCHAR(64) NOT NULL COMMENT '存储位置编码',
    COMMENT = '存储位置';

-- 保留策略的外键值，使用新列名和新约束名恢复删除保护。
ALTER TABLE sysbase_storage_policy
    DROP FOREIGN KEY fk_storage_policy_config,
    RENAME INDEX fk_storage_policy_config TO fk_storage_policy_provider,
    CHANGE COLUMN storage_config_id storage_provider_id BIGINT NOT NULL COMMENT '存储位置ID';
ALTER TABLE sysbase_storage_policy
    ADD CONSTRAINT fk_storage_policy_provider FOREIGN KEY (storage_provider_id)
    REFERENCES sysbase_storage_provider (id) ON DELETE RESTRICT;

-- 原地修改菜单和权限，保留角色、套餐绑定的权限主键。
START TRANSACTION;
UPDATE sysbase_permission_function
SET name = REPLACE(name, '存储配置', '存储位置'),
    module = IF(module = 'StorageConfig', 'StorageProvider', module),
    route = IF(route = '/storage/config', '/storage/provider', route),
    permission = REPLACE(permission, 'StorageConfig:', 'StorageProvider:')
WHERE module = 'StorageConfig' OR route = '/storage/config' OR permission LIKE '%StorageConfig:%';

UPDATE sysbase_permission_field
SET module = 'StorageProvider'
WHERE module = 'StorageConfig';

UPDATE sysbase_permission_field
SET field = CASE field
    WHEN 'storageConfigId' THEN 'storageProviderId'
    WHEN 'storageConfigName' THEN 'storageProviderName'
    END
WHERE module = 'StoragePolicy' AND field IN ('storageConfigId', 'storageConfigName');
COMMIT;
