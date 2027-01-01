-- 仅供未添加备注字段的旧版存储表执行一次。
ALTER TABLE sysbase_storage_provider ADD COLUMN remark VARCHAR(500) DEFAULT NULL COMMENT '备注' AFTER status;
ALTER TABLE sysbase_storage_policy ADD COLUMN remark VARCHAR(500) DEFAULT NULL COMMENT '备注' AFTER sort;
