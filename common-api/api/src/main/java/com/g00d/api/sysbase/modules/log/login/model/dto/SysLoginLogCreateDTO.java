package com.g00d.api.sysbase.modules.log.login.model.dto;

import com.g00d.api.sysbase.modules.log.login.model.entity.SysLoginLogEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.Data;
import lombok.EqualsAndHashCode;

/**
 * 业务类-创建登录日志
 */

@Data
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysLoginLogEntity.class)
public class SysLoginLogCreateDTO extends SysLoginLogEntity {

}
