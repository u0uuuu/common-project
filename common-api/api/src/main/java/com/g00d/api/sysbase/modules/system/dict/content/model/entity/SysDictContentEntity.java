package com.g00d.api.sysbase.modules.system.dict.content.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.entity.BaseTenantEntity;
import com.g00d.api.sysbase.modules.system.dict.content.model.vo.SysDictContentVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-字典内容
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysDictContentVO.class)
@TableName("sysbase_sys_dict_content")
public class SysDictContentEntity extends BaseTenantEntity {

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
    // 附加字段

    // ======================================================

}
