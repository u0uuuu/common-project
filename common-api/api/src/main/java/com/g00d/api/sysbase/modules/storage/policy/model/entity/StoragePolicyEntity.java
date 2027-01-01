package com.g00d.api.sysbase.modules.storage.policy.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.g00d.api.sysbase.common.model.entity.BaseTenantEntity;
import com.g00d.api.sysbase.modules.storage.policy.model.vo.StoragePolicyVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-存储策略
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = StoragePolicyVO.class)
@TableName("sysbase_storage_policy")
public class StoragePolicyEntity extends BaseTenantEntity {

    /** 存储策略名称 */
    private String name;

    /** 存储策略编码 */
    private String code;

    /** 存储位置 */
    private Long storageProviderId;

    /** 路径模板 */
    private String pathTemplate;

    /** 单文件最大字节数 */
    private Long maxFileSize;

    /** 允许的扩展名 */
    private String allowedExtensions;

    /** 排序 */
    private Integer sort;

    /** 备注 */
    private String remark;
}
