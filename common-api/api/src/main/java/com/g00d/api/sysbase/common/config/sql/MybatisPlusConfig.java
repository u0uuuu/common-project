package com.g00d.api.sysbase.common.config.sql;

import com.baomidou.mybatisplus.annotation.DbType;
import com.baomidou.mybatisplus.extension.plugins.MybatisPlusInterceptor;
import com.baomidou.mybatisplus.extension.plugins.inner.DataPermissionInterceptor;
import com.baomidou.mybatisplus.extension.plugins.inner.PaginationInnerInterceptor;
import com.g00d.api.sysbase.common.config.sql.plugin.datapermission.DataPermissionPlugin;
import com.g00d.api.sysbase.common.config.sql.plugin.tenant.TenantPlugin;
import com.g00d.api.sysbase.common.config.sql.plugin.tenant.TenantPluginInterceptor;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * MybatisPlus 配置类
 */

@Configuration
@RequiredArgsConstructor
public class MybatisPlusConfig {

    private final TenantPlugin tenantPlugin;
    private final DataPermissionPlugin dataScopePlugin;

    /**
     * MybatisPlus插件
     */
    @Bean
    public MybatisPlusInterceptor mybatisPlusInterceptor() {
        MybatisPlusInterceptor interceptor = new MybatisPlusInterceptor();

        // 多租户插件
        interceptor.addInnerInterceptor(new TenantPluginInterceptor(tenantPlugin));

        // 数据权限插件
        interceptor.addInnerInterceptor(new DataPermissionInterceptor(dataScopePlugin));

        // 分页插件，必须最后添加
        interceptor.addInnerInterceptor(new PaginationInnerInterceptor(DbType.MYSQL));

        return interceptor;
    }

}
