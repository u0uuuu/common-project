package com.g00d.api.sysbase.common.config.sql.plugin.tenant;

import com.baomidou.mybatisplus.extension.plugins.handler.TenantLineHandler;
import com.baomidou.mybatisplus.extension.plugins.inner.TenantLineInnerInterceptor;
import com.g00d.api.sysbase.modules.auth.context.RequestContext;
import com.g00d.api.sysbase.modules.system.user.enums.SysUserType;

import net.sf.jsqlparser.expression.Expression;
import net.sf.jsqlparser.expression.LongValue;
import net.sf.jsqlparser.expression.operators.relational.InExpression;
import net.sf.jsqlparser.expression.operators.relational.ParenthesedExpressionList;
import net.sf.jsqlparser.schema.Table;
import net.sf.jsqlparser.statement.select.Select;
import java.util.Locale;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * 统一处理租户隔离和全局字典、分类的查询共享。
 * 普通租户查询共享表时可读取租户 0 和当前租户的数据，其他表沿用单租户过滤。
 * 全局共享只作用于查询，平台管理员和忽略表沿用原有规则。
 */
public class TenantPluginInterceptor extends TenantLineInnerInterceptor {
  /**
   * 全局租户 ID。
   *
   * 约定 tenant_id = 0 的字典和分类数据对所有正常租户可读。
   * 此 ID 只在指定共享表的 SELECT 条件中追加，
   * 不会追加到普通表，也不会追加到 UPDATE、DELETE 条件中。
   */
  private static final Long GLOBAL_TENANT_ID = 0L;
  /**
   * 支持全局数据共享的表名集合。
   *
   * 构造时统一规范化，并转为不可修改的集合，
   * 避免后续修改配置影响正在执行的请求。
   *
   * 此集合与 TenantLineHandler.ignoreTable() 的忽略表集合不同：
   * 全局共享表仍然需要租户过滤，只是查询时额外允许 tenant_id = 0。
   */
  private final Set<String> globalReadTables;
  /**
   * 标记当前线程是否正在处理 SELECT 的租户条件。
   *
   * 拦截器通常作为 Spring 单例被多个请求共享，
   * 因此不能使用普通 boolean 字段记录查询状态，
   * 否则不同线程之间可能相互影响。
   *
   * 使用 ThreadLocal 将状态限定在当前线程中。
   * SELECT 处理完成后，会在 finally 中恢复或移除该状态。
   */
  private final ThreadLocal<Boolean> selectMode = new ThreadLocal<>();

  /**
   * 创建自定义租户拦截器。
   *
   * @param tenantLineHandler 租户处理器，提供当前租户 ID、
   *                          租户字段名以及忽略表规则
   */
  public TenantPluginInterceptor(
      TenantLineHandler tenantLineHandler) {
    // 将租户处理器交给父类，继续复用原有的 SQL 解析及写入处理逻辑。
    super(tenantLineHandler);
    // 与运行时的表名使用相同的规范化规则：
    // 去掉反引号、双引号，并统一转为小写。
    this.globalReadTables = Set.of(
        "sysbase_sys_dict_title",
        "sysbase_sys_dict_content",
        // 分类标题和内容同时共享，保证标题列表与分类树的可见范围一致。
        "sysbase_sys_category_title",
        "sysbase_sys_category_content").stream()
        .map(TenantPluginInterceptor::normalizeTableName)
        .collect(Collectors.toUnmodifiableSet());
  }

  /**
   * 统一表名格式：移除反引号、双引号，并转换为小写。
   */
  public static String normalizeTableName(String tableName) {
    return tableName
        .replace("`", "")
        .replace("\"", "")
        .toLowerCase(Locale.ROOT);
  }

  /**
   * 处理 SELECT 语句。
   *
   * 此处只设置查询模式，具体的 SQL 遍历继续交给父类。
   * 父类解析查询中的表时，会调用 buildTableExpression()，
   * 此时该方法可根据查询模式生成多个租户的 IN 条件。
   *
   * @param select 已解析的 SELECT 语法树
   * @param index  当前语句在解析结果中的索引
   * @param sql    原始 SQL 文本
   * @param obj    SQL 解析过程携带的上下文参数
   */
  @Override
  protected void processSelect(
      Select select,
      int index,
      String sql,
      Object obj) {
    // 保存进入本方法之前的状态，支持同一线程中嵌套处理时恢复上下文。
    Boolean previousMode = selectMode.get();
    // 当前处理的是 SELECT，启用多租户查询规则。
    selectMode.set(Boolean.TRUE);
    try {
      // 复用父类对 SELECT、子查询、联表等结构的解析处理。
      super.processSelect(select, index, sql, obj);
    } finally {
      // 无论解析成功还是抛出异常，都必须恢复状态。
      // 原来没有状态时直接移除，避免在线程池复用线程时残留。
      if (previousMode == null) {
        selectMode.remove();
      } else {
        selectMode.set(previousMode);
      }
    }
  }

  /**
   * 构建指定表的租户过滤表达式。
   *
   * 本方法返回当前表需要追加的条件；
   * 原有 WHERE 条件与此表达式的组合由父类负责。
   *
   * <p>
   * 忽略表和平台管理员沿用原有豁免规则，只有共享表的查询追加全局租户。
   *
   * @param table        当前正在处理的表，包含表名及可能存在的别名
   * @param where        当前 SQL 中已有的条件表达式
   * @param whereSegment 父类解析过程中传递的上下文标识
   * @return 当前表的租户条件；
   *         返回 null 表示不为该表追加租户条件
   */
  @Override
  public Expression buildTableExpression(
      Table table,
      Expression where,
      String whereSegment) {

    // 表名规范化
    String tableName = TenantPluginInterceptor.normalizeTableName(table.getName());

    // 忽略表名
    if (getTenantLineHandler().ignoreTable(tableName)) {
      return null;
    }

    // 平台管理员
    if (SysUserType.PLATFORM_ADMIN.getType().equals(RequestContext.get().getUserType())) {
      return null;
    }

    // 不是Select模式
    if (!Boolean.TRUE.equals(selectMode.get())) {
      return super.buildTableExpression(table, where, whereSegment);
    }

    // 普通表继续使用父类的单租户过滤。
    if (!globalReadTables.contains(tableName)) {
      return super.buildTableExpression(table, where, whereSegment);
    }

    // 构建全局租户 ID 列表
    ParenthesedExpressionList<Expression> values = new ParenthesedExpressionList<>();
    values.add(new LongValue(GLOBAL_TENANT_ID));
    values.add(new LongValue(RequestContext.get().getTenantId()));

    // 构建租户字段 IN (...) 表达式。
    InExpression condition = new InExpression();
    condition.setLeftExpression(getAliasColumn(table));
    condition.setRightExpression(values);

    // 返回当前表需要追加的租户条件。
    return condition;
  }

}