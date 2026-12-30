package com.g00d.api.sysbase.modules.system.user.model.vo;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.g00d.api.sysbase.common.model.vo.BaseVO;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldInfo;
import com.g00d.api.sysbase.modules.permission.field.annotation.IgnoreField;
import com.g00d.api.sysbase.modules.permission.field.annotation.SysFieldPermission;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 视图类-用户
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@SysFieldPermission(value = "SysUser", desc = "用户管理")
public class SysUserVO extends BaseVO {

    // ======================================================
    // 业务字段

    /**
     * 用户名
     */
    @FieldInfo("用户名")
    private String username;

    /**
     * 用户类型
     */
    @FieldInfo("用户类型")
    private String type;

    /**
     * 密码
     */
    private String password;

    /**
     * 昵称
     */
    @FieldInfo("昵称")
    private String nickname;

    /**
     * 用户头像
     */
    @FieldInfo("用户头像")
    private String avatar;

    /**
     * 性别,0女1男
     */
    @FieldInfo("性别")
    private Integer sex;

    /**
     * 邮箱
     */
    @FieldInfo("邮箱")
    private String mail;

    /**
     * 手机号
     */
    @FieldInfo("手机号")
    private String mobile;

    /**
     * 出生日期
     */
    @FieldInfo("出生日期")
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate birthday;

    /**
     * 状态,0停用1启用
     */
    @FieldInfo("状态")
    private Integer status;

    /**
     * 备注
     */
    @FieldInfo("备注")
    private String remark;

    /**
     * 登录次数
     */
    @IgnoreField
    private Long loginCount;

    /**
     * 上次登录时间
     */
    @FieldInfo("上次登录时间")
    private LocalDateTime lastLoginTime;

    /**
     * 上次登录IP
     */
    @FieldInfo("上次登录IP")
    private String lastLoginIp;

    /**
     * 密码修改时间
     */
    @FieldInfo("密码修改时间")
    private LocalDateTime passwordUpdateTime;

    // ======================================================
    // 关联字段

    /**
     * 用户角色
     */
    @IgnoreField
    private List<SysUserRoleBO> roles;

    /**
     * 用户部门岗位
     */
    @IgnoreField
    private List<SysUserDeptPostBO> deptPosts;

    // ======================================================
    // 附加字段


    // ======================================================
}
