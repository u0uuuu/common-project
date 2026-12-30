package com.g00d.api.sysbase.modules.category.content.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-分类内容
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class SysCategoryContentQuery extends BaseQuery {

    /** 所属分类标题编码 */
    private String titleCode;

    /** 上级内容主键，0 表示顶级分类。 */
    private Long parentId;

    /** 分类内容名称 */
    private String name;

    /** 分类内容编码 */
    private String code;

    /** 状态（1 启用，0 停用） */
    private Integer status;
}
