package com.g00d.api.sysbase.modules.system.user.model.entity;

import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.TableName;
import com.g00d.api.sysbase.common.model.entity.BaseTenantEntity;
import com.g00d.api.sysbase.modules.system.user.model.vo.SysUserVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

/**
 * 实体类-用户
 */

@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysUserVO.class)
@TableName("sysbase_sys_user")
public class SysUserEntity extends BaseTenantEntity {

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
    private LocalDateTime birthday;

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

    // ======================================================
    // 附加字段

    // ======================================================

}
