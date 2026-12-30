package com.g00d.api.sysbase.modules.auth.model.vo;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Set;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.modules.auth.context.SysFieldPermissionContext;
import com.g00d.api.sysbase.modules.permission.module.model.vo.SysModulePermissionVO;
import com.g00d.api.sysbase.modules.system.user.model.vo.SysUserDeptPostBO;
import lombok.Data;

/**
 * 登录成功返回的认证信息
 */

@Data
public class SysAuthVO {

    // ======================================================================
    // 登录上下文
    /**
     * 登录令牌
     */
    private String accessToken;

    /**
     * 登录令牌过期时间
     */
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime expireTime;

    /**
     * 刷新令牌
     */
    private String refreshToken;

    /**
     * 刷新令牌过期时间
     */
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime refreshExpireTime;

    /**
     * 登录时间
     */
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime loginTime;

    /**
     * 登录IP
     */
    private String loginIp;

    /**
     * 登录地点
     */
    private String loginLocation;
    // ======================================================================
    // 租户信息

    /**
     * 租户id
     */
    @JsonSerialize(using = ToStringSerializer.class)
    private Long tenantId;
    // ======================================================================
    // 用户信息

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
     * 昵称
     */
    private String nickname;

    /**
     * 用户头像
     */
    private String avatar;

    /**
     * 用户部门岗位
     */
    private List<SysUserDeptPostBO> deptPosts;

    /**
     * 用户类型
     */
    private String userType;

    /**
     * 性别,0女1男
     */
    private Integer sex;

    /**
     * 邮箱
     */
    private String mail;

    /**
     * 手机号
     */
    private String mobile;

    /**
     * 出生日期
     */
    private LocalDateTime birthday;
    // ======================================================================
    // 权限信息

    /**
     * 用户可访问的模块
     */
    private Set<String> modules;

    /**
     * 角色编码列表
     */
    private Set<String> roleCodes;

    /**
     * 前端权限列表
     */
    private Set<String> viewPermissions;

    /**
     * 前端菜单列表
     */
    private List<SysModulePermissionVO> menus;

    /**
     * 字段权限Map, 外层key为模块名, 内层key为字段名
     */
    private Map<String, Map<String, SysFieldPermissionContext>> fieldPermissions;
    // ======================================================================
}
