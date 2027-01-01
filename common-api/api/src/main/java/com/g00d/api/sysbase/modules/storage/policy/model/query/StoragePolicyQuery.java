package com.g00d.api.sysbase.modules.storage.policy.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-存储策略
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class StoragePolicyQuery extends BaseQuery {

    /** 存储策略名称 */
    private String name;

    /** 存储策略编码 */
    private String code;

    /** 存储位置 */
    private Long storageProviderId;

    /** 路径模板 */
    private String pathTemplate;

    /** 备注 */
    private String remark;
}
