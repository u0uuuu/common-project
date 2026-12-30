package com.g00d.api.sysbase.modules.file.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.g00d.api.sysbase.common.model.entity.BaseTenantEntity;
import com.g00d.api.sysbase.modules.file.model.vo.SysFileVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

/**
 * 实体类-文件管理
 */

@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysFileVO.class)
@TableName("sysbase_sys_file")
public class SysFileEntity extends BaseTenantEntity {

    // ======================================================
    // 业务字段

    /**
     * 父级ID
     */
    private Long parentId;

    /**
     * 文件名
     */
    private String name;

    /**
     * 扩展名
     */
    private String extension;

    /**
     * 文件大小, 单位字节
     */
    private Long size;

    /**
     * 类型: 文件、文件夹
     */
    private String type;

    /**
     * 存储位置
     */
    private String storageType;

    /**
     * 对象键
     */
    private String objectKey;

    /**
     * 哈希值
     */
    private String hash;

    /**
     * 备注
     */
    private String remark;

    // ======================================================
    // 关联字段

    // ======================================================
    // 附加字段

    // ======================================================

}
