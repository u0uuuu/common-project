package com.g00d.api.sysbase.modules.system.dict.title.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.g00d.api.sysbase.common.model.entity.BaseTenantEntity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-字典标题
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@TableName("sysbase_sys_dict_title")
public class SysDictTitleEntity extends BaseTenantEntity {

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
    // 附加字段

    // ======================================================
}
