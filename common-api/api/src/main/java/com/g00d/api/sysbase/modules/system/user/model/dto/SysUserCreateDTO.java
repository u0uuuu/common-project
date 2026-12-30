package com.g00d.api.sysbase.modules.system.user.model.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.modules.system.user.model.entity.SysUserEntity;
import com.g00d.api.sysbase.modules.system.user.model.vo.SysUserDeptPostBO;
import com.g00d.api.sysbase.modules.system.user.model.vo.SysUserRoleBO;

import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 业务类-创建用户
 */

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysUserEntity.class)
public class SysUserCreateDTO {

    // ======================================================
    // 业务字段

    /**
     * 用户名
     */
    private String username;

    /**
     * 用户类型
     */
    private String type;

    /**
     * 密码
     */
    @lombok.ToString.Exclude
    @com.alibaba.fastjson2.annotation.JSONField(serialize = false)
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String password;

    /**
     * 昵称
     */
    private String nickname;

    /**
     * 用户头像
     */
    private String avatar;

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
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate birthday;

    /**
     * 状态,0停用1启用
     */
    private Integer status;

    /**
     * 备注
     */
    private String remark;

    /**
     * 登录次数
     */
    private Long loginCount;

    /**
     * 上次登录时间
     */
    private LocalDateTime lastLoginTime;

    /**
     * 上次登录时间
     */
    private String lastLoginIp;

    /**
     * 密码修改时间
     */
    private LocalDateTime passwordUpdateTime;

    // ======================================================
    // 关联字段

    /**
     * 用户角色
     */
    @JsonSerialize(using = ToStringSerializer.class)
    private List<SysUserRoleBO> roles;

    /**
     * 用户部门岗位
     */
    private List<SysUserDeptPostBO> deptPosts;
    // ======================================================

}
