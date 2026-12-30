package com.g00d.api.sysbase.modules.auth.manager;

import java.time.LocalDateTime;

import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.baomidou.mybatisplus.core.toolkit.Wrappers;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.common.utils.RequestUtils;
import com.g00d.api.sysbase.modules.auth.context.AuthContext;
import com.g00d.api.sysbase.modules.auth.enums.AuthApiResultCode;
import com.g00d.api.sysbase.modules.log.login.mapper.LoginLogMapper;
import com.g00d.api.sysbase.modules.log.login.model.entity.LoginLogEntity;
import com.g00d.api.sysbase.modules.system.user.mapper.UserMapper;
import com.g00d.api.sysbase.modules.system.user.model.entity.UserEntity;

import lombok.RequiredArgsConstructor;

/** 登录统计及审计持久化。 */
@Component
@RequiredArgsConstructor
public class LoginAudit {
    private final UserMapper users;
    private final LoginLogMapper logs;

    /** 登录统计与成功日志在同一事务提交，不修改账号密码。 */

    @SuppressWarnings("null")
    @Transactional(rollbackFor = Exception.class)
    public void success(AuthContext context, UserEntity user) {
        // 按账号状态和密码原值更新。HEX 逐字节比对，避免大小写不敏感及一元 BINARY 的解析问题。
        var update = Wrappers.<UserEntity>lambdaUpdate()
                .eq(UserEntity::getId, user.getId()).eq(UserEntity::getTenantId, context.getTenantId())
                .eq(UserEntity::getStatus, 1).eq(UserEntity::getType, user.getType())
                .apply("HEX(password) = HEX({0})", user.getPassword())
                .setSql("login_count = COALESCE(login_count, 0) + 1")
                .set(UserEntity::getLastLoginIp, context.getLoginIp())
                .set(UserEntity::getLastLoginTime, context.getLoginTime());
        // 登录期间账号发生变化时拒绝签发本次会话。
        if (users.update(null, update) != 1) {
            throw new BusinessException(AuthApiResultCode.WrongPassword);
        }
        write(context, null);
    }

    /** 仅记录身份、时间及结果，排除密码、验证码和令牌。 */
    public void write(AuthContext context, String error) {
        // 失败时只使用本次请求已确认的身份字段。
        LoginLogEntity log = new LoginLogEntity();
        log.setTenantId(context.getTenantId());
        log.setUserId(context.getUserId());
        log.setUsername(context.getUsername());
        log.setNickname(context.getNickname());
        log.setTime(error == null ? context.getLoginTime() : LocalDateTime.now());
        log.setIp(RequestUtils.getIp());
        log.setType("Web");
        log.setUserAgent(RequestUtils.getUserAgent());
        // 检查实际写入结果。
        log.setSuccess(error == null);
        log.setErrorMsg(error);
        if (logs.insert(log) != 1) {
            throw new IllegalStateException("写入登录日志失败");
        }
    }
}
