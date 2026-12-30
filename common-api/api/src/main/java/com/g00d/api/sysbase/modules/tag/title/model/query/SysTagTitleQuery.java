package com.g00d.api.sysbase.modules.tag.title.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-标签标题
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class SysTagTitleQuery extends BaseQuery {

    /** 标签标题名称 */
    private String name;

    /** 标签标题编码 */
    private String code;

    /** 状态（1 启用，0 停用） */
    private Integer status;
}
