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
  public static AuthContext get() {
    String KEY = "RequestContext";
    RequestAttributes attributes = RequestContextHolder.currentRequestAttributes();
    AuthContext authContext = (AuthContext) attributes.getAttribute(KEY, RequestAttributes.SCOPE_REQUEST);
    if (authContext == null) {
      authContext = new AuthContext();
      attributes.setAttribute(KEY, authContext, RequestAttributes.SCOPE_REQUEST);
    }
    return authContext;
  }

  /**
   * 设置上下文
   */
  @SuppressWarnings("null")
  public static void set(AuthContext authContext) {
    String KEY = "RequestContext";
    RequestAttributes attributes = RequestContextHolder.currentRequestAttributes();
    attributes.setAttribute(KEY, authContext, RequestAttributes.SCOPE_REQUEST);
  }

}
