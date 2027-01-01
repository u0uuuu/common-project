package com.g00d.api.sysbase.modules.config.model.vo;

import com.g00d.api.sysbase.common.model.vo.BaseVO;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldInfo;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldPermission;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 视图类-配置
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@FieldPermission(value = "Config", desc = "配置管理")
public class ConfigVO extends BaseVO {

    /** 配置键 */
    @FieldInfo("配置键")
    private String configKey;

    /** 配置值 */
    @FieldInfo("配置值")
    private String configValue;
}
