package com.g00d.api.sysbase.modules.auth.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import com.g00d.api.sysbase.modules.auth.cache.SysAuthCache;
import com.g00d.api.sysbase.modules.auth.context.RequestContext;
import cn.dev33.satoken.interceptor.SaInterceptor;
import cn.dev33.satoken.router.SaHttpMethod;
import cn.dev33.satoken.router.SaRouter;
import lombok.RequiredArgsConstructor;

@Configuration
@RequiredArgsConstructor
public class SaTokenConfig implements WebMvcConfigurer {

    private final SysAuthCache sysAuthCache;

    /** 在业务请求进入控制器前恢复认证上下文。 */
    @Override
    @SuppressWarnings("null")
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(new SaInterceptor(handle -> {

            // 必须在登录校验前执行，跳过本拦截器的后续鉴权
            SaRouter.match(SaHttpMethod.OPTIONS).stop();

            // 令牌与服务端身份均有效时才设置请求上下文。
            RequestContext.set(sysAuthCache.requireContext());

        }))
                .addPathPatterns("/**")
                .excludePathPatterns(
                        "/auth/**",
                        "/error",
                        "/file/download/**",
                        "/permission/field/map",
                        "/permission/module/map",
                        "/system/post/query/page2");
    }
}
