package com.g00d.api.sysbase.modules.system.dict.content.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-字典内容
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class SysDictContentQuery extends BaseQuery {

        // ======================================================
        // 业务字段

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
