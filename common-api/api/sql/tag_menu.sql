-- 旧库请先执行 permission_table_upgrade.sql 完成功能权限表改名。
-- 在系统管理下添加标签管理入口，点击标题名称进入标签内容页。
-- 仅当系统管理目录存在且没有同名模块或相同路由时插入。
INSERT INTO sysbase_permission_function
    (parent_id, name, icon, type, module, route, sort, cache, visible,
     enter_animate, leave_animate, show_animate, create_time, update_time, status, deleted)
SELECT d.id, '标签管理', 'lucide:tags', 'Page', 'TagTitle', '/tag/title',
       (SELECT COALESCE(MAX(m.sort), 0) + 1 FROM sysbase_permission_function m WHERE m.parent_id = d.id),
       0, 1, d.enter_animate, d.leave_animate, d.show_animate, NOW(), NOW(), 1, 0
FROM sysbase_permission_function d
WHERE d.type = 'Dir' AND d.route = '/system' AND d.status = 1
  AND (d.deleted = 0 OR d.deleted IS NULL)
  AND NOT EXISTS (
      SELECT 1 FROM sysbase_permission_function
      WHERE route = '/tag/title' OR module = 'TagTitle'
  )
ORDER BY d.id LIMIT 1;
