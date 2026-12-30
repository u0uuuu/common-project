package com.g00d.api.sysbase.modules.monitor.onlineuser.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.entity.BaseEntity;
import com.g00d.api.sysbase.modules.monitor.onlineuser.model.vo.SysOnlineUserVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-在线用户
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysOnlineUserVO.class)
@TableName("sysbase_sys_monitor_online_user")
public class SysOnlineUserEntity extends BaseEntity {

    // ======================================================
    // 业务字段

    /**
     * 父级id
     */
    private Long parentId;

    /**
     * 名称
     */
    private String name;

    // ======================================================
    // 关联字段

    // ======================================================
    // 附加字段

    /**
     * 租户id
     */
    @JsonSerialize(using = ToStringSerializer.class)
    private Long tenantId;
    // ======================================================

}
