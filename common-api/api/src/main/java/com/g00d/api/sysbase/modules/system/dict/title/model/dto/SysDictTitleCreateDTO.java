package com.g00d.api.sysbase.modules.system.dict.title.model.dto;

import com.g00d.api.sysbase.modules.system.dict.title.model.entity.SysDictTitleEntity;

import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 业务类-创建字典标题
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysDictTitleEntity.class)
public class SysDictTitleCreateDTO {

    // ======================================================
    // 业务字段

    /**
     * 字典标题名称
     */
    private String name;

    /**
     * 字典标题编码
     */
    private String code;

    /**
     * 字典标题类型
     */
    private String type;

    /**
     * 显示顺序
     */
    private Integer sort;

    /**
     * 状态,0停用1启用
     */
    private Integer status;

    /**
     * 字典标题描述
     */
    private String description;

    /**
     * 备注
     */
    private String remark;

    // ======================================================

}
