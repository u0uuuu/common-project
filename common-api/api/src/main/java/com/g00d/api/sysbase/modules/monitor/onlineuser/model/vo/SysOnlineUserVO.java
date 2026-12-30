package com.g00d.api.sysbase.modules.monitor.onlineuser.model.vo;

import java.time.LocalDateTime;

import com.g00d.api.sysbase.common.model.vo.BaseVO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 视图类-在线用户
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class SysOnlineUserVO extends BaseVO {

    // ======================================================
    // 业务字段
    /**
     * 用户id
     */
    private Long userId;

    /**
     * 用户名
     */
    private String username;

    /**
     * 用户昵称
     */
    private String nickname;

    /**
     * Token
     */
    private String token;

    /**
     * 登录IP
     */
    private String ip;

    /**
     * 登录地点
     */
    private String location;

    /**
     * 浏览器
     */
    private String browser;

    /**
     * 操作系统
     */
    private String os;

    /**
     * 客户端类型
     */
    private String clientType;

    /**
     * 登录时间
     */
    private LocalDateTime loginTime;

    /**
     * 最后活动时间
     */
    private LocalDateTime lastActiveTime;

    /**
     * token过期时间
     */
    private LocalDateTime expireTime;

    // ======================================================
    // 关联字段

    // ======================================================
    // 附加字段

    // ======================================================

}
