package com.g00d.api.sysbase.modules.log.login.model.query;

import java.time.LocalDateTime;
import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-登录日志
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class LoginLogQuery extends BaseQuery {

    // ======================================================
    // 业务字段

    /**
     * 用户名
     */
    private String username;

    /**
     * 用户昵称
     */
    private String nickname;

    /**
     * 登录方式: Web/APP/客户端
     */
    private String type;

    /**
     * 登录时间
     */
    private LocalDateTime time;

    /**
     * 登录IP
     */
    private String ip;

    /**
     * 登录地点
     */
    private String location;

    /**
     * 客户端User-Agent
     */
    private String userAgent;

    /**
     * 浏览器
     */
    private String brower;

    /**
     * 操作系统
     */
    private String os;

    /**
     * 登录是否成功
     */
    private Boolean success;

    /**
     * 错误信息
     */
    private String errorMsg;

    // ======================================================
    // 关联字段

    // ======================================================
    // 附加字段

    // ======================================================

}
