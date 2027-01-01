package com.g00d.api.sysbase.modules.storage.provider.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.g00d.api.sysbase.common.model.entity.BaseTenantEntity;
import com.g00d.api.sysbase.modules.storage.provider.model.vo.StorageProviderVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-存储位置
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = StorageProviderVO.class)
@TableName("sysbase_storage_provider")
public class StorageProviderEntity extends BaseTenantEntity {

    /** 存储位置名称 */
    private String name;

    /** 存储位置编码 */
    private String code;

    /** 存储类型 */
    private String type;

    /** 服务端点 */
    private String endpoint;

    /** 访问密钥 ID */
    private String accessKey;

    /** 访问密钥 */
    @lombok.ToString.Exclude
    @com.alibaba.fastjson2.annotation.JSONField(serialize = false)
    @com.fasterxml.jackson.annotation.JsonProperty(access = com.fasterxml.jackson.annotation.JsonProperty.Access.WRITE_ONLY)
    private String secretKey;

    /** 存储桶名称 */
    private String bucket;

    /** 存储区域 */
    private String region;

    /** 路径访问模式 */
    private Boolean pathStyle;

    /** 基础路径 */
    private String basePath;

    /** 排序 */
    private Integer sort;

    /** 状态 */
    private Integer status;

    /** 备注 */
    private String remark;
}
