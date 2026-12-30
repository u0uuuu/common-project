package com.g00d.api.sysbase.modules.system.dict.content.model.dto;

import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.modules.system.dict.content.model.entity.SysDictContentEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 业务类-创建字典内容
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysDictContentEntity.class)
public class SysDictContentCreateDTO {

    // ======================================================
    // 业务字段

    /**
     * 父级id
     */
    @JsonSerialize(using = ToStringSerializer.class)
    private Long parentId;

    /**
     * 字典内容名称
     */
    private String name;

    /**
     * 字典内容值
     */
    private String value;

    /**
     * 字典内容编码
     */
    private String code;

    /**
     * 字典内容样式
     */
    private String style;

    /**
     * 显示顺序
     */
    private Integer sort;

    /**
     * 状态,0停用1启用
     */
    private Integer status;

    /**
     * 是否默认
     */
    private Integer defaultFlag;

    /**
     * 备注
     */
    private String remark;

    // ======================================================
    // 关联字段

    /**
     * 字典标题编码
     */
    private String dictCode;
    // ======================================================
}
