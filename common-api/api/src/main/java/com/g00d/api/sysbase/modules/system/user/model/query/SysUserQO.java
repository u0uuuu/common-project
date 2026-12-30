package com.g00d.api.sysbase.modules.system.user.model.query;

import java.time.LocalDateTime;
import java.util.List;
import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-用户
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class SysUserQO extends BaseQuery {

        // ======================================================
        // 业务字段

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

        /**
         * 用户角色id列表
         */
        private List<Long> roleIds;

        /**
         * 用户部门id列表
         */
        private List<Long> deptIds;

        /**
         * 用户岗位id列表
         */
        private List<Long> postIds;

        // ======================================================

}
