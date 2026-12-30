package com.g00d.api.sysbase.modules.category.content.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.g00d.api.sysbase.common.model.entity.BaseTenantEntity;
import com.g00d.api.sysbase.modules.category.content.model.vo.SysCategoryContentVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-分类内容
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysCategoryContentVO.class)
@TableName("sysbase_sys_category_content")
public class SysCategoryContentEntity extends BaseTenantEntity {

    /** 所属分类标题编码 */
    private String titleCode;

    /** 上级内容主键，0 表示顶级分类。 */
    private Long parentId;

    /** 分类内容名称 */
    private String name;

    /** 分类内容编码 */
    private String code;

    /** 分类内容图标，可填写 Iconify 图标名称。 */
    private String icon;

    /** 显示顺序 */
    private Integer sort;

    /** 状态（1 启用，0 停用） */
    private Integer status;

    /** 备注 */
    private String remark;
}
