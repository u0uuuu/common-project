package com.g00d.api.sysbase.modules.auth.config;

import cn.dev33.satoken.stp.StpInterface;
import org.springframework.stereotype.Component;
import com.g00d.api.sysbase.modules.auth.context.RequestContext;
import java.util.List;

/**
 * 自定义权限接口实现类
 */

@Component
public class SaTokenPermission implements StpInterface {

    /**
     * 返回用户的权限码列表
     */
    @Override
    public List<String> getPermissionList(Object loginId, String loginType) {
        return RequestContext.get().getApiPermissions().keySet().stream().toList();
    }

    /**
     * 返回用户的角色列表
     */
    @Override
    public List<String> getRoleList(Object loginId, String loginType) {
        return RequestContext.get().getRoleCodes().stream().toList();
    }

}
