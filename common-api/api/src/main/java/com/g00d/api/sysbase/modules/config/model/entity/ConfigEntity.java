package com.g00d.api.sysbase.modules.config.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.g00d.api.sysbase.common.model.entity.BaseTenantEntity;
import com.g00d.api.sysbase.modules.config.model.vo.ConfigVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-配置
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = ConfigVO.class)
@TableName("sysbase_config")
public class ConfigEntity extends BaseTenantEntity {

    /** 配置键 */
    private String configKey;

    /** 配置值 */
    private String configValue;
}
