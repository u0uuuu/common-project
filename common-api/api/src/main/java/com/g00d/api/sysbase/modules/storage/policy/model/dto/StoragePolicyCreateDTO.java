package com.g00d.api.sysbase.modules.storage.policy.model.dto;

import com.g00d.api.sysbase.modules.storage.policy.model.entity.StoragePolicyEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import jakarta.validation.constraints.*;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 业务类-创建存储策略
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = StoragePolicyEntity.class)
public class StoragePolicyCreateDTO {

    /** 存储策略名称 */
    @NotBlank(message = "存储策略名称不能为空")
    @Size(max = 100, message = "存储策略名称最多100个字符")
    private String name;

    /** 存储策略编码 */
    @NotBlank(message = "存储策略编码不能为空")
    @Size(max = 64, message = "存储策略编码最多64个字符")
    private String code;

    /** 存储位置 */
    @NotNull(message = "存储位置不能为空")
    @Positive(message = "存储位置必须大于零")
    private Long storageProviderId;

    /** 路径模板 */
    @NotBlank(message = "路径模板不能为空")
    @Size(max = 512, message = "路径模板最多512个字符")
    private String pathTemplate;

    /** 单文件最大字节数 */
    @NotNull(message = "单文件最大字节数不能为空")
    @Positive(message = "单文件最大字节数必须大于零")
    private Long maxFileSize;

    /** 允许的扩展名 */
    @Size(max = 1024, message = "允许的扩展名最多1024个字符")
    private String allowedExtensions;

    /** 排序 */
    private Integer sort;

    /** 备注 */
    @Size(max = 500, message = "备注最多500个字符")
    private String remark;
}
