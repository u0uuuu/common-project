package com.g00d.api.sysbase.modules.storage.policy.model.vo;

import com.g00d.api.sysbase.common.model.vo.BaseVO;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldInfo;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldPermission;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 视图类-存储策略
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@FieldPermission(value = "StoragePolicy", desc = "存储策略管理")
public class StoragePolicyVO extends BaseVO {

    /** 存储策略名称 */
    @FieldInfo("存储策略名称")
    private String name;

    /** 存储策略编码 */
    @FieldInfo("存储策略编码")
    private String code;

    /** 存储位置 */
    @FieldInfo("存储位置")
    @com.fasterxml.jackson.databind.annotation.JsonSerialize(using = com.fasterxml.jackson.databind.ser.std.ToStringSerializer.class)
    private Long storageProviderId;

    /** 路径模板 */
    @FieldInfo("路径模板")
    private String pathTemplate;

    /** 单文件最大字节数 */
    @FieldInfo("单文件最大字节数")
    @com.fasterxml.jackson.databind.annotation.JsonSerialize(using = com.fasterxml.jackson.databind.ser.std.ToStringSerializer.class)
    private Long maxFileSize;

    /** 允许的扩展名 */
    @FieldInfo("允许的扩展名")
    private String allowedExtensions;

    /** 排序 */
    @FieldInfo("排序")
    private Integer sort;

    /** 关联存储位置名称，供列表展示 */
    @FieldInfo("存储位置名称")
    private String storageProviderName;

    /** 备注 */
    @FieldInfo("备注")
    private String remark;
}
