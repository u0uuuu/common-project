package com.g00d.api.sysbase.modules.system.post.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-岗位
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class SysPostQuery extends BaseQuery {

        // ======================================================
        // 业务字段

        /**
         * 岗位名称
         */
        private String name;

        /**
         * 岗位编码
         */
        private String code;

        /**
         * 岗位类型
         */
        private String type;

        /**
         * 显示顺序
         */
        private Integer sort;

        /**
         * 状态
         */
        private Integer status;

        /**
         * 备注
         */
        private String remark;

        // ======================================================

}
