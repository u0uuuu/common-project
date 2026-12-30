package com.g00d.api.sysbase.modules.monitor.onlineuser.model.dto;

import com.g00d.api.sysbase.modules.monitor.onlineuser.model.entity.SysOnlineUserEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 业务类-创建在线用户
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysOnlineUserEntity.class)
public class SysOnlineUserCreateDTO {

    // ======================================================
    // 业务字段

    /**
     * 名称
     */
    private String name;

    // ======================================================
    // 关联字段

    // ======================================================
    // 附加字段

    // ======================================================

}
