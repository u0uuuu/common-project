package com.g00d.api.sysbase.modules.category.title.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-分类标题
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class SysCategoryTitleQuery extends BaseQuery {

    /** 分类标题名称 */
    private String name;

    /** 分类标题编码 */
    private String code;

    /** 状态（1 启用，0 停用） */
    private Integer status;
}
