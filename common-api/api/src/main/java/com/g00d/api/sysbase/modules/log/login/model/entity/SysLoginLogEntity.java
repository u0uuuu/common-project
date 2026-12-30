package com.g00d.api.sysbase.modules.log.login.model.entity;

import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.TableName;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.entity.BaseTenantEntity;
import com.g00d.api.sysbase.modules.log.login.model.vo.SysLoginLogVO;

import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-登录日志
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysLoginLogVO.class)
@TableName("sysbase_log_login")
public class SysLoginLogEntity extends BaseTenantEntity {

    // ======================================================
    // 业务字段

    /**
     * 用户id
     */
    @JsonSerialize(using = ToStringSerializer.class)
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
    private String browser;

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
