package com.g00d.api.sysbase.modules.storage.provider.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-存储位置
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class StorageProviderQuery extends BaseQuery {

    /** 存储位置名称 */
    private String name;

    /** 存储位置编码 */
    private String code;

    /** 存储类型 */
    private String type;

    /** 状态 */
    private Integer status;

    /** 备注 */
    private String remark;
}
