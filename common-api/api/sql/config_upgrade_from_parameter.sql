-- 已有参数表的数据库执行一次此脚本。全新安装只执行 config.sql。
ALTER TABLE sysbase_parameter
    CHANGE COLUMN param_key config_key VARCHAR(128) NOT NULL COMMENT '配置键',
    CHANGE COLUMN param_value config_value VARCHAR(4096) NOT NULL COMMENT '配置值',
    RENAME INDEX uk_tenant_param_key TO uk_tenant_config_key,
    COMMENT = '配置管理',
    RENAME TO sysbase_config;
