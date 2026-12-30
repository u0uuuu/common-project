package com.g00d.api.sysbase.modules.category.title.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.g00d.api.sysbase.common.model.entity.BaseTenantEntity;
import com.g00d.api.sysbase.modules.category.title.model.vo.SysCategoryTitleVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-分类标题
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysCategoryTitleVO.class)
@TableName("sysbase_sys_category_title")
public class SysCategoryTitleEntity extends BaseTenantEntity {

    /** 分类标题名称 */
    private String name;

    /** 分类标题编码 */
    private String code;

    /** 分类标题图标，可填写 Iconify 图标名称。 */
    private String icon;

    /** 显示顺序 */
    private Integer sort;

    /** 状态（1 启用，0 停用） */
    private Integer status;

    /** 备注 */
    private String remark;
}
