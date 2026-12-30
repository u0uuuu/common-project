package com.g00d.api.sysbase.common.config.sql.plugin.tenant;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;
import com.g00d.api.sysbase.modules.auth.context.RequestContext;
import com.g00d.api.sysbase.modules.system.user.enums.SysUserType;

/** 使用项目实际的表登记和 SQL 解析器检查分类共享的读写边界。 */
class CategoryTenantPluginTest {
    private static final TenantPluginInterceptor PLUGIN =
            new TenantPluginInterceptor(new TenantPlugin(new TableNameRegistry()));

    /** 准备普通租户请求，避免平台管理员的豁免规则影响断言。 */
    @BeforeEach
    void prepare() {
        // 建立独立的请求上下文并指定当前租户。
        RequestContextHolder.setRequestAttributes(new ServletRequestAttributes(new MockHttpServletRequest()));
        RequestContext.get().setTenantId(42L);
        RequestContext.get().setUserType(SysUserType.TENANT_USER.getType());
    }

    /** 释放请求上下文。 */
    @AfterEach
    void release() {
        // 避免下一条用例复用本次租户。
        RequestContextHolder.resetRequestAttributes();
    }

    /** 分类和字典四张表均共享全局记录，普通表仍只读取当前租户。 */
    @Test
    void shareCategoryAndDictionaryOnly() {
        // 使用别名验证追加的条件不会覆盖原有业务筛选。
        for (String table : List.of("sysbase_sys_category_title", "sysbase_sys_category_content",
                "sysbase_sys_dict_title", "sysbase_sys_dict_content")) {
            String sql = PLUGIN.parserSingle("SELECT a.id FROM " + table + " a WHERE a.status = 1", null);
            assertTrue(sql.contains("a.tenant_id IN (0, 42)"), sql);
            assertTrue(sql.contains("a.status = 1"), sql);
        }
        // 岗位表不能随分类共享全局数据。
        String post = PLUGIN.parserSingle("SELECT id FROM sysbase_sys_post", null);
        assertTrue(post.contains("tenant_id = 42"), post);
    }

    /** 查询共享不得扩大更新和删除范围。 */
    @Test
    void restrictCategoryWrites() {
        // 同线程先查询再写入，验证查询状态已恢复。
        PLUGIN.parserSingle("SELECT id FROM sysbase_sys_category_title", null);
        for (String statement : List.of("UPDATE sysbase_sys_category_title SET status = 0 WHERE id = 1",
                "DELETE FROM sysbase_sys_category_content WHERE id = 2")) {
            String sql = PLUGIN.parserSingle(statement, null);
            assertTrue(sql.contains("tenant_id = 42"), sql);
            assertFalse(sql.contains("IN (0, 42)"), sql);
        }
    }
}
