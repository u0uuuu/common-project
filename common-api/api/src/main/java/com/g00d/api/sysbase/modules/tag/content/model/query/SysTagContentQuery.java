package com.g00d.api.sysbase.modules.tag.content.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-标签内容
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class SysTagContentQuery extends BaseQuery {

    /** 所属标签标题编码 */
    private String titleCode;

    /** 上级内容主键，0 表示顶级标签。 */
    private Long parentId;

    /** 标签内容名称 */
    private String name;

    /** 标签内容编码 */
    private String code;

    /** 状态（1 启用，0 停用） */
    private Integer status;
}
