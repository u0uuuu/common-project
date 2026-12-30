package com.g00d.api.sysbase.modules.auth.cache;

import java.util.concurrent.TimeUnit;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.modules.auth.enums.SysAuthApiResultCode;
import org.springframework.stereotype.Component;
import com.alicp.jetcache.Cache;
import com.alicp.jetcache.CacheManager;
import com.g00d.api.sysbase.common.utils.CacheUtils;
import com.g00d.api.sysbase.common.utils.StringUtils;
import com.g00d.api.sysbase.modules.auth.context.SysAuthContext;
import cn.dev33.satoken.stp.StpUtil;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class SysAuthCache {

  private final CacheManager cacheManager;

  private Cache<String, SysAuthContext> authCache;

  // 模块名称
  protected String module = StringUtils.removeSuffix(this.getClass().getSimpleName(), "Cache");

  /**
   * 初始化缓存
   */
  @PostConstruct
  private void init() {
    authCache = cacheManager.getOrCreateCache(CacheUtils.getQuickConfig(module));
  }

  /**
   * 缓存认证上下文
   */
  public void saveAuthContext(SysAuthContext context, long ttl) {
    // 永久令牌使用零过期时长，其余令牌必须仍在有效期内。
    if (ttl < -1 || ttl == 0 || !authCache.PUT(context.getAccessToken(), context,
        ttl == -1 ? 0 : ttl, TimeUnit.SECONDS).isSuccess()) {
      throw new BusinessException(SysAuthApiResultCode.NotLogin);
    }
  }

  /** 同时核验令牌、用户及租户，缓存缺失时拒绝访问。 */
  public SysAuthContext requireContext() {
    // 先通过 Sa-Token 检查，再按令牌查询认证快照。
    StpUtil.checkLogin();
    String token = StpUtil.getTokenValue();
    SysAuthContext context = authCache.get(token);
    // 不允许缺失上下文时退回空身份。
    if (context == null || context.getTenantId() == null || context.getUserId() == null
        || context.getTenantId() < 0 || context.getApiPermissions() == null || context.getRoles() == null
        || context.getRoleCodes() == null || context.getLoginTime() == null
        || !token.equals(context.getAccessToken()) || context.getUserId() != StpUtil.getLoginIdAsLong()) {
      throw new BusinessException(SysAuthApiResultCode.NotLogin);
    }
    return context;
  }

  /** 按注销前保存的令牌删除认证缓存。 */
  public void removeAuthContext(String token) {
    // 只移除本次会话。
    authCache.remove(token);
  }
}
