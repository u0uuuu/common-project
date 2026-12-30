package com.g00d.api.sysbase.modules.log.operate.model.dto;

import com.g00d.api.sysbase.modules.log.operate.model.entity.OperateLogEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.Data;
import lombok.EqualsAndHashCode;

/**
 * 业务类-更新操作日志
 */

@Data
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = OperateLogEntity.class)
public class OperateLogUpdateDTO extends OperateLogCreateDTO {

}
