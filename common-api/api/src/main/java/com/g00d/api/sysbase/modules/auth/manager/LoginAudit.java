package com.g00d.api.sysbase.modules.auth.manager;

import java.time.LocalDateTime;

import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.baomidou.mybatisplus.core.toolkit.Wrappers;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.common.utils.RequestUtils;
import com.g00d.api.sysbase.modules.auth.context.SysAuthContext;
import com.g00d.api.sysbase.modules.auth.enums.SysAuthApiResultCode;
import com.g00d.api.sysbase.modules.log.login.mapper.SysLoginLogMapper;
import com.g00d.api.sysbase.modules.log.login.model.entity.SysLoginLogEntity;
import com.g00d.api.sysbase.modules.system.user.mapper.SysUserMapper;
import com.g00d.api.sysbase.modules.system.user.model.entity.SysUserEntity;

import lombok.RequiredArgsConstructor;

/** 登录统计及审计持久化。 */
@Component
@RequiredArgsConstructor
public class LoginAudit {
    private final SysUserMapper users;
    private final SysLoginLogMapper logs;

    /** 登录统计与成功日志在同一事务提交，不修改账号密码。 */

    @SuppressWarnings("null")
    @Transactional(rollbackFor = Exception.class)
    public void success(SysAuthContext context, SysUserEntity user) {
        // 按账号状态和密码原值更新。HEX 逐字节比对，避免大小写不敏感及一元 BINARY 的解析问题。
        var update = Wrappers.<SysUserEntity>lambdaUpdate()
                .eq(SysUserEntity::getId, user.getId()).eq(SysUserEntity::getTenantId, context.getTenantId())
                .eq(SysUserEntity::getStatus, 1).eq(SysUserEntity::getType, user.getType())
                .apply("HEX(password) = HEX({0})", user.getPassword())
                .setSql("login_count = COALESCE(login_count, 0) + 1")
                .set(SysUserEntity::getLastLoginIp, context.getLoginIp())
                .set(SysUserEntity::getLastLoginTime, context.getLoginTime());
        // 登录期间账号发生变化时拒绝签发本次会话。
        if (users.update(null, update) != 1) {
            throw new BusinessException(SysAuthApiResultCode.WrongPassword);
        }
        write(context, null);
    }

    /** 仅记录身份、时间及结果，排除密码、验证码和令牌。 */
    public void write(SysAuthContext context, String error) {
        // 失败时只使用本次请求已确认的身份字段。
        SysLoginLogEntity log = new SysLoginLogEntity();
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
