package com.g00d.api.sysbase.modules.auth.context;

import org.springframework.web.context.request.RequestAttributes;
import org.springframework.web.context.request.RequestContextHolder;
import lombok.NoArgsConstructor;

/**
 * 请求上下文
 */
@NoArgsConstructor
public final class RequestContext {

  /**
   * 获取上下文
   */
  public static SysAuthContext get() {
    String KEY = "RequestContext";
    RequestAttributes attributes = RequestContextHolder.currentRequestAttributes();
    SysAuthContext sysAuthContext = (SysAuthContext) attributes.getAttribute(KEY, RequestAttributes.SCOPE_REQUEST);
    if (sysAuthContext == null) {
      sysAuthContext = new SysAuthContext();
      attributes.setAttribute(KEY, sysAuthContext, RequestAttributes.SCOPE_REQUEST);
    }
    return sysAuthContext;
  }

  /**
   * 设置上下文
   */
  @SuppressWarnings("null")
  public static void set(SysAuthContext sysAuthContext) {
    String KEY = "RequestContext";
    RequestAttributes attributes = RequestContextHolder.currentRequestAttributes();
    attributes.setAttribute(KEY, sysAuthContext, RequestAttributes.SCOPE_REQUEST);
  }

}
