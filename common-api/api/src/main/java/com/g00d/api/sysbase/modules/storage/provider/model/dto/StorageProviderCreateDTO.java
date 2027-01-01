package com.g00d.api.sysbase.modules.storage.provider.model.dto;

import com.g00d.api.sysbase.modules.storage.provider.model.entity.StorageProviderEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import jakarta.validation.constraints.*;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 业务类-创建存储位置
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = StorageProviderEntity.class)
public class StorageProviderCreateDTO {

    /** 存储位置名称 */
    @NotBlank(message = "存储位置名称不能为空")
    @Size(max = 100, message = "存储位置名称最多100个字符")
    private String name;

    /** 存储位置编码 */
    @NotBlank(message = "存储位置编码不能为空")
    @Size(max = 64, message = "存储位置编码最多64个字符")
    private String code;

    /** 存储类型 */
    @NotBlank(message = "存储类型不能为空")
    @Size(max = 16, message = "存储类型最多16个字符")
    @Pattern(regexp = "LOCAL|S3", message = "存储类型仅支持 LOCAL 或 S3")
    private String type;

    /** 服务端点 */
    @Size(max = 512, message = "服务端点最多512个字符")
    private String endpoint;

    /** 访问密钥 ID */
    @Size(max = 256, message = "访问密钥 ID最多256个字符")
    private String accessKey;

    /** 访问密钥 */
    @lombok.ToString.Exclude
    @com.alibaba.fastjson2.annotation.JSONField(serialize = false)
    @com.fasterxml.jackson.annotation.JsonProperty(access = com.fasterxml.jackson.annotation.JsonProperty.Access.WRITE_ONLY)
    @Size(max = 512, message = "访问密钥最多512个字符")
    private String secretKey;

    /** 存储桶名称 */
    @Size(max = 128, message = "存储桶名称最多128个字符")
    private String bucket;

    /** 存储区域 */
    @Size(max = 128, message = "存储区域最多128个字符")
    private String region;

    /** 路径访问模式 */
    private Boolean pathStyle;

    /** 基础路径 */
    @Size(max = 512, message = "基础路径最多512个字符")
    private String basePath;

    /** 排序 */
    private Integer sort;

    /** 状态 */
    private Integer status;

    /** 备注 */
    @Size(max = 500, message = "备注最多500个字符")
    private String remark;
}
