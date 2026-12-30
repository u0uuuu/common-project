package com.g00d.api.sysbase.modules.monitor.onlineuser.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-在线用户
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class SysOnlineUserQO extends BaseQuery {

    // ======================================================
    // 业务字段

    /**
     * 名称
     */
    private String name;

    // ======================================================
    // 关联字段

    // ======================================================
    // 附加字段

    // ======================================================

}
