package com.g00d.api.sysbase.modules.storage.provider.model.vo;

import com.g00d.api.sysbase.common.model.vo.BaseVO;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldInfo;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldPermission;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 视图类-存储位置
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@FieldPermission(value = "StorageProvider", desc = "存储位置管理")
public class StorageProviderVO extends BaseVO {

    /** 存储位置名称 */
    @FieldInfo("存储位置名称")
    private String name;

    /** 存储位置编码 */
    @FieldInfo("存储位置编码")
    private String code;

    /** 存储类型 */
    @FieldInfo("存储类型")
    private String type;

    /** 服务端点 */
    @FieldInfo("服务端点")
    private String endpoint;

    /** 访问密钥 ID */
    @FieldInfo("访问密钥 ID")
    private String accessKey;

    /** 存储桶名称 */
    @FieldInfo("存储桶名称")
    private String bucket;

    /** 存储区域 */
    @FieldInfo("存储区域")
    private String region;

    /** 路径访问模式 */
    @FieldInfo("路径访问模式")
    private Boolean pathStyle;

    /** 基础路径 */
    @FieldInfo("基础路径")
    private String basePath;

    /** 排序 */
    @FieldInfo("排序")
    private Integer sort;

    /** 状态 */
    @FieldInfo("状态")
    private Integer status;

    /** 备注 */
    @FieldInfo("备注")
    private String remark;
}
