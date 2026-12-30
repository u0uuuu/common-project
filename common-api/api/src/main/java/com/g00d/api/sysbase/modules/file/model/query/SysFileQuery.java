package com.g00d.api.sysbase.modules.file.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.Data;
import lombok.EqualsAndHashCode;

/**
 * 查询类-文件管理
 */
@Data
@EqualsAndHashCode(callSuper = false)
public class SysFileQuery extends BaseQuery {

    private Long parentId;
    private String name;
    private String extension;
    private Long size;
    private String type;
    private String storageType;
    private String objectKey;
    private String hash;
    private String remark;

}
