-- 仅在旧表存在、新表不存在时执行一次。MySQL DDL 会隐式提交。
-- 保留原有主键、索引和字段，包括 plan_id 和 tenant_plan_id。
RENAME TABLE
    sysbase_tenant TO sysbase_saas_tenant,
    sysbase_tenant_plan TO sysbase_saas_plan,
    sysbase_tenant_plan_permission TO sysbase_saas_plan_permission;
