package com.g00d.api.sysbase.modules.storage.policy.model.dto;

import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.modules.storage.policy.model.entity.StoragePolicyEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 业务类-更新存储策略
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = StoragePolicyEntity.class)
public class StoragePolicyUpdateDTO extends StoragePolicyCreateDTO {

    // ======================================================
    // 附加字段

    /**
     * 主键id
     */
    @JsonSerialize(using = ToStringSerializer.class)
    @jakarta.validation.constraints.NotNull(message = "请选择要修改的记录")
    private Long id;
    // ======================================================

}
