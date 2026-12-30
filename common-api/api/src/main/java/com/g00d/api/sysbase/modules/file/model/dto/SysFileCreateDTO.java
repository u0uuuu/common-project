package com.g00d.api.sysbase.modules.file.model.dto;

import com.g00d.api.sysbase.modules.file.model.entity.SysFileEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 业务类-创建文件管理
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysFileEntity.class)
public class SysFileCreateDTO {

    // ======================================================
    // 业务字段

    /**
     * 所在目录id
     */
    private Long parentId;

    /**
     * 类型: 文件、文件夹
     */
    private String type;

    /**
     * 名称
     */
    private String name;

    // ======================================================
    // 关联字段

    // ======================================================
    // 附加字段

    // ======================================================

}
