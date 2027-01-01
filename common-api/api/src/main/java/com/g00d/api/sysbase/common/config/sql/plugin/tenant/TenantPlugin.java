package com.g00d.api.sysbase.common.config.sql.plugin.tenant;

import org.springframework.stereotype.Component;
import com.baomidou.mybatisplus.extension.plugins.handler.TenantLineHandler;
import com.g00d.api.sysbase.modules.auth.context.RequestContext;
import lombok.RequiredArgsConstructor;
import net.sf.jsqlparser.expression.Expression;
import net.sf.jsqlparser.expression.LongValue;

@Component
@RequiredArgsConstructor
public class TenantPlugin implements TenantLineHandler {

  private final TableNameRegistry tenantEntityRegistry;

  /**
   * 获取当前租户ID
   */
  @Override
  public Expression getTenantId() {
    Long tenantId = RequestContext.get().getTenantId();
    // System.out.println("当前租户ID: " + tenantId);
    if (tenantId == null || tenantId < 0) {
      throw new IllegalStateException("当前租户 ID 未设置或无效");
    }
    return new LongValue(tenantId);
  }

  /**
   * 获取租户ID列名
   */
  @Override
  public String getTenantIdColumn() {
    return "tenant_id";
  }

  /**
   * 仅对注册器中包含 tenantId 字段的表启用租户过滤，其他表（包括未登记表）均忽略。
   */
  @Override
  public boolean ignoreTable(String tableName) {
    return !tenantEntityRegistry.getTablesWithTenantId().contains(tableName);
  }

}
