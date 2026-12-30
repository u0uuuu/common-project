package com.g00d.api.sysbase.modules.monitor.onlineuser.model.dto;

import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.modules.monitor.onlineuser.model.entity.SysOnlineUserEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 业务类-更新在线用户
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysOnlineUserEntity.class)
public class SysOnlineUserUpdateDTO extends SysOnlineUserCreateDTO {

    // ======================================================
    // 附加字段

    /**
     * 主键id
     */
    @JsonSerialize(using = ToStringSerializer.class)
    private Long id;
    // ======================================================

}
