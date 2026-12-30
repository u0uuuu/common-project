package com.g00d.api.sysbase.modules.auth.manager;

import java.time.LocalDateTime;
import org.springframework.stereotype.Component;
import com.baomidou.mybatisplus.core.toolkit.Wrappers;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.common.utils.RequestUtils;
import com.g00d.api.sysbase.modules.auth.cache.SysAuthCache;
import com.g00d.api.sysbase.modules.auth.context.RequestContext;
import com.g00d.api.sysbase.modules.auth.context.SysAuthContext;
import com.g00d.api.sysbase.modules.auth.model.dto.SysLoginDTO;
import com.g00d.api.sysbase.modules.auth.enums.SysAuthApiResultCode;
import com.g00d.api.sysbase.modules.auth.model.vo.SysAuthVO;
import com.g00d.api.sysbase.modules.auth.model.vo.SysLoginPageInfoVO;
import com.g00d.api.sysbase.modules.system.user.model.entity.SysUserEntity;
import com.g00d.api.sysbase.modules.system.user.enums.SysUserType;
import com.g00d.api.sysbase.modules.saas.plan.model.entity.SaasPlanEntity;
import com.g00d.api.sysbase.modules.saas.plan.mapper.SaasPlanMapper;
import com.g00d.api.sysbase.modules.saas.tenant.model.entity.SaasTenantEntity;
import com.g00d.api.sysbase.modules.saas.tenant.mapper.SaasTenantMapper;
import cn.dev33.satoken.stp.StpUtil;
import lombok.RequiredArgsConstructor;
import io.github.linpeilie.Converter;
import com.g00d.api.sysbase.modules.system.user.mapper.SysUserMapper;
import com.g00d.api.sysbase.modules.system.user.UserPassword;
import cn.dev33.satoken.stp.parameter.SaLoginParameter;
import org.springframework.util.StringUtils;

@Component
@RequiredArgsConstructor
public class SysAuthManager {

  private final SaasTenantMapper saasTenantMapper;
  private final SaasPlanMapper saasPlanMapper;
  private final SysUserMapper users;
  private final LoginPermissions permissions;
  private final LoginAudit audit;
  private final SysAuthCache sysAuthCache;
  private final Converter converter;

  /** 按域名首段获取可登录的Saas租户的页面信息。 */
  public SysLoginPageInfoVO loginPageInfo(String host) {
    // 缺失域名或Saas租户不可用时保持原有空页面响应。
    SysLoginPageInfoVO empty = SysLoginPageInfoVO.builder().name("").title("").style("").build();
    if (!StringUtils.hasText(host)) {
      return empty;
    }
    String code = host.trim().split("[.:]", 2)[0];
    if (!StringUtils.hasText(code)) {
      return empty;
    }
    // 登录页面与密码认证共用Saas租户状态和有效期规则。
    @SuppressWarnings("null")
    SaasTenantEntity tenant = saasTenantMapper.selectOne(Wrappers.<SaasTenantEntity>lambdaQuery()
        .eq(SaasTenantEntity::getCode, code));
    SaasPlanEntity plan = activePlan(tenant);
    if (plan == null) {
      return empty;
    }
    // 仅返回展示字段，不把停用原因作为页面样式。
    return SysLoginPageInfoVO.builder().id(tenant.getId()).name(tenant.getName())
        .title(plan.getName()).style("").build();
  }

  /** 到期时刻起禁止登录，无到期时间视为长期有效。 */
  private SaasPlanEntity activePlan(SaasTenantEntity tenant) {
    // 先核验Saas租户，避免无效Saas套餐主键触发查询。
    if (tenant == null || !Integer.valueOf(1).equals(tenant.getStatus()) || tenant.getPlanId() == null
        || (tenant.getExpireTime() != null && !tenant.getExpireTime().isAfter(LocalDateTime.now()))) {
      return null;
    }
    // 缺失或停用的Saas套餐均不可用于登录。
    SaasPlanEntity plan = saasPlanMapper.selectById(tenant.getPlanId());
    return plan != null && Integer.valueOf(1).equals(plan.getStatus()) ? plan : null;
  }

  /** 校验凭据和授权范围，最后创建独立的登录会话。 */
  public SysAuthVO login(SysLoginDTO dto) {
    // 服务直接调用时同样拒绝无效参数，密码保留原始空格。
    if (dto == null || dto.getTenantId() == null || dto.getTenantId() < 0
        || !StringUtils.hasText(dto.getUsername()) || !StringUtils.hasText(dto.getPassword())) {
      throw new BusinessException(SysAuthApiResultCode.WrongPassword);
    }
    // 在第一次查询前设置租户，禁止继承旧请求的管理员身份。
    SysAuthContext context = new SysAuthContext();
    context.setTenantId(dto.getTenantId());
    context.setUsername(dto.getUsername().trim());
    RequestContext.set(context);
    try {
      // 明确限定租户，重复账号也拒绝登录。
      @SuppressWarnings("null")
      var matches = users.selectList(Wrappers.<SysUserEntity>lambdaQuery()
          .eq(SysUserEntity::getTenantId, context.getTenantId())
          .eq(SysUserEntity::getUsername, context.getUsername()).last("LIMIT 2"));
      if (matches.size() != 1 || !UserPassword.matches(dto.getPassword(), matches.get(0).getPassword())) {
        throw new BusinessException(SysAuthApiResultCode.WrongPassword);
      }
      // 通过凭据验证后才加载角色、Saas套餐与字段授权。
      SysUserEntity user = matches.get(0);
      prepare(context, user);
      return issue(context, user);
    } catch (BusinessException failure) {
      // 业务拒绝只记录统一错误信息。
      audit.write(context, failure.getMsg());
      throw failure;
    }
  }

  /** 区分平台账号和租户账号，核验Saas租户有效期及Saas套餐。 */
  private void prepare(SysAuthContext context, SysUserEntity user) {
    // 平台身份仅限租户零，未知身份不授予任何权限。
    boolean platform = SysUserType.PLATFORM_ADMIN.getType().equals(user.getType());
    boolean tenantUser = SysUserType.TENANT_ADMIN.getType().equals(user.getType())
        || SysUserType.TENANT_USER.getType().equals(user.getType())
        || SysUserType.DEMO_USER.getType().equals(user.getType());
    if (!context.getTenantId().equals(user.getTenantId()) || !Integer.valueOf(1).equals(user.getStatus())
        || !(context.getTenantId() == 0 ? platform : tenantUser)) {
      throw new BusinessException(SysAuthApiResultCode.WrongPassword);
    }
    // 租户账号必须属于有效Saas套餐。
    Long planId = null;
    if (!platform) {
      SaasTenantEntity tenant = saasTenantMapper.selectById(context.getTenantId());
      if (activePlan(tenant) == null) {
        throw new BusinessException(SysAuthApiResultCode.WrongPassword);
      }
      planId = tenant.getPlanId();
    }
    // 仅复制用户展示字段，不把密码放入缓存。
    context.setUserId(user.getId());
    context.setUsername(user.getUsername());
    context.setUserType(user.getType());
    context.setNickname(user.getNickname());
    context.setAvatar(user.getAvatar());
    context.setSex(user.getSex());
    context.setMail(user.getMail());
    context.setMobile(user.getMobile());
    context.setBirthday(user.getBirthday());
    permissions.populate(context, planId);
  }

  /** 签发令牌，缓存或审计失败时撤销本次会话。 */
  private SysAuthVO issue(SysAuthContext context, SysUserEntity user) {
    // 禁止共享令牌，失败补偿不会注销其他设备。
    context.setLoginTime(LocalDateTime.now());
    context.setLoginIp(RequestUtils.getIp());
    StpUtil.login(user.getId(), new SaLoginParameter().setIsShare(false));
    try {
      // 使用实际剩余时长，不把访问令牌复制为刷新令牌。
      context.setAccessToken(StpUtil.getTokenValue());
      long ttl = StpUtil.getTokenTimeout();
      context.setExpireTime(ttl < 0 ? null : LocalDateTime.now().plusSeconds(ttl));
      SysAuthVO result = converter.convert(context, SysAuthVO.class);
      // 菜单和前端权限仅在登录响应返回。
      context.setMenus(null);
      context.setViewPermissions(null);
      sysAuthCache.saveAuthContext(context, ttl);
      audit.success(context, user);
      return result;
    } catch (RuntimeException failure) {
      // 数据库事务无法回滚令牌和缓存，显式清理。
      logout();
      throw failure;
    }
  }

  /** 注销当前设备，提前保留缓存键。 */
  public void logout() {
    // 先使令牌失效，残留缓存也不能用于认证。
    String token = StpUtil.getTokenValue();
    StpUtil.logout();
    if (StringUtils.hasText(token)) {
      sysAuthCache.removeAuthContext(token);
    }
  }

  /** 校验令牌和对应的服务端身份。 */
  public void checkToken() {
    // 与业务拦截器使用同一校验逻辑。
    RequestContext.set(sysAuthCache.requireContext());
  }

  /** 续期当前令牌，重新加载账号状态和权限。 */
  public void updateToken() {
    // 在原租户范围重新验证账号和Saas套餐。
    SysAuthContext previous = sysAuthCache.requireContext();
    SysAuthContext context = new SysAuthContext();
    context.setTenantId(previous.getTenantId());
    RequestContext.set(context);
    try {
      // 已删除、禁用或改密的用户必须重新登录。
      SysUserEntity user = users.selectById(previous.getUserId());
      if (user == null || (user.getPasswordUpdateTime() != null
          && user.getPasswordUpdateTime().isAfter(previous.getLoginTime()))) {
        throw new BusinessException(SysAuthApiResultCode.NotLogin);
      }
      prepare(context, user);
      // 沿用原始登录时间和令牌，按服务端配置同步缓存期限。
      context.setLoginTime(previous.getLoginTime());
      context.setLoginIp(previous.getLoginIp());
      context.setAccessToken(previous.getAccessToken());
      context.setMenus(null);
      context.setViewPermissions(null);
      long ttl = StpUtil.getStpLogic().getConfigOrGlobal().getTimeout();
      StpUtil.renewTimeout(ttl);
      context.setExpireTime(ttl < 0 ? null : LocalDateTime.now().plusSeconds(ttl));
      sysAuthCache.saveAuthContext(context, ttl);
    } catch (RuntimeException failure) {
      // 避免继续使用失效的授权快照。
      logout();
      throw failure;
    }
  }
}
