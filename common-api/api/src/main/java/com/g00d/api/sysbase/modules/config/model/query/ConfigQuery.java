package com.g00d.api.sysbase.modules.config.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-配置
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class ConfigQuery extends BaseQuery {

    /** 配置键 */
    private String configKey;

    /** 配置值 */
    private String configValue;
}
