-- 仅向登录页对应的启用租户添加演示数据，名称或编码冲突时不覆盖原记录。
SET @tag_tenant = (SELECT id FROM sysbase_saas_tenant WHERE code='xntu' AND status=1);
SET @tag_base = (CAST(UNIX_TIMESTAMP(NOW(3))*1000 AS UNSIGNED) - 1288834974657) << 22;
INSERT INTO sysbase_sys_tag_title
(id,tenant_id,name,code,icon,sort,status,remark,create_time,update_time) VALUES
(@tag_base+101,@tag_tenant,'设备类型','demo_device','mdi:devices',1,1,'标签功能测试',NOW(),NOW()),
(@tag_base+102,@tag_tenant,'工单优先级','demo_priority','mdi:flag-outline',2,1,'标签功能测试',NOW(),NOW()),
(@tag_base+103,@tag_tenant,'客户画像','demo_customer','mdi:account-group-outline',3,1,'标签功能测试',NOW(),NOW());

INSERT INTO sysbase_sys_tag_content
(id,tenant_id,title_code,parent_id,name,code,color,sort,status,remark,create_time,update_time) VALUES
(@tag_base+1,@tag_tenant,'demo_device',0,'巡检设备','inspection','#2563EB',1,1,'标签功能测试',NOW(),NOW()),
(@tag_base+2,@tag_tenant,'demo_device',@tag_base+1,'巡检机器人','robot','#0891B2',2,1,'标签功能测试',NOW(),NOW()),
(@tag_base+3,@tag_tenant,'demo_device',@tag_base+2,'轮式机器人','wheeled','#047857',3,1,'标签功能测试',NOW(),NOW()),
(@tag_base+4,@tag_tenant,'demo_device',@tag_base+2,'履带式机器人','tracked','#7C3AED',4,1,'标签功能测试',NOW(),NOW()),
(@tag_base+5,@tag_tenant,'demo_device',@tag_base+1,'工业相机','camera','#C2410C',5,1,'标签功能测试',NOW(),NOW()),
(@tag_base+6,@tag_tenant,'demo_device',0,'环境传感器','sensor','#0F766E',6,1,'标签功能测试',NOW(),NOW()),
(@tag_base+7,@tag_tenant,'demo_device',@tag_base+6,'温湿度传感器','climate','#0369A1',7,1,'标签功能测试',NOW(),NOW()),
(@tag_base+8,@tag_tenant,'demo_device',@tag_base+6,'烟雾传感器','smoke','#BE123C',8,1,'标签功能测试',NOW(),NOW()),
(@tag_base+9,@tag_tenant,'demo_device',@tag_base+6,'旧款温度探头','legacy','#64748B',9,0,'标签功能测试',NOW(),NOW()),
(@tag_base+10,@tag_tenant,'demo_priority',0,'紧急','urgent','#DC2626',10,1,'标签功能测试',NOW(),NOW()),
(@tag_base+11,@tag_tenant,'demo_priority',0,'高优先级','high','#C2410C',11,1,'标签功能测试',NOW(),NOW()),
(@tag_base+12,@tag_tenant,'demo_priority',0,'常规','normal','#2563EB',12,1,'标签功能测试',NOW(),NOW()),
(@tag_base+13,@tag_tenant,'demo_priority',0,'低优先级','low','#15803D',13,1,'标签功能测试',NOW(),NOW()),
(@tag_base+14,@tag_tenant,'demo_customer',0,'合作阶段','stage','#4338CA',14,1,'标签功能测试',NOW(),NOW()),
(@tag_base+15,@tag_tenant,'demo_customer',@tag_base+14,'潜在客户','lead','#0E7490',15,1,'标签功能测试',NOW(),NOW()),
(@tag_base+16,@tag_tenant,'demo_customer',@tag_base+14,'试用中','trial','#B45309',16,1,'标签功能测试',NOW(),NOW()),
(@tag_base+17,@tag_tenant,'demo_customer',@tag_base+14,'已签约','signed','#15803D',17,1,'标签功能测试',NOW(),NOW()),
(@tag_base+18,@tag_tenant,'demo_customer',0,'重点客户','vip','#A21CAF',18,1,'标签功能测试',NOW(),NOW());
