package com.g00d.api.sysbase.modules.config.model.dto;

import com.g00d.api.sysbase.modules.config.model.entity.ConfigEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.NoArgsConstructor;

/**
 * 业务类-创建配置
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@AutoMapper(target = ConfigEntity.class)
public class ConfigCreateDTO {

    /** 配置键 */
    @NotBlank
    @Size(max = 128)
    private String configKey;

    /** 配置值 */
    @NotNull
    @Size(max = 4096)
    private String configValue;
}
