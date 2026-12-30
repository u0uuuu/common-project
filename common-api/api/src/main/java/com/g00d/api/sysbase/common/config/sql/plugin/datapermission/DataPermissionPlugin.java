package com.g00d.api.sysbase.common.config.sql.plugin.datapermission;

import com.baomidou.mybatisplus.extension.plugins.handler.MultiDataPermissionHandler;
import net.sf.jsqlparser.expression.Expression;
import net.sf.jsqlparser.expression.LongValue;
import net.sf.jsqlparser.schema.Table;
// import java.util.Locale;
import org.springframework.stereotype.Component;
import net.sf.jsqlparser.expression.operators.relational.EqualsTo;

/**
 * 数据权限插件
 */
@Component
public class DataPermissionPlugin implements MultiDataPermissionHandler {

  @Override
  public Expression getSqlSegment(Table table, Expression where, String mappedStatementId) {
    // String tableName = table.getName().toLowerCase(Locale.ROOT);
    // System.out.println("数据范围插件——当前表名：" + tableName);
    // System.out.println("数据范围插件——当前表名：" + table.getName());
    // System.out.println("数据范围插件——当前WHERE条件：" + where);
    // System.out.println("数据范围插件——当前Mapper方法：" + mappedStatementId);

    // 不同的表使用不同的数据权限SQL拼接功能

    // return null;
    return deny();
  }

  /**
   * 构建等于条件
   */
  // private Expression buildEquals(Table table, String column, Long value) {
  // if (column == null || value == null) {
  // return deny();
  // }
  // return new EqualsTo(new Column(getColumnName(table, column)), new
  // LongValue(value));
  // }

  /**
   * 构建IN条件
   */
  // private Expression buildIn(Table table, String column, Set<Long> values) {
  // if (column == null || values == null || values.isEmpty()) {
  // return deny();
  // }
  // List<LongValue> expressions =
  // values.stream().sorted().map(LongValue::new).toList();
  // return new InExpression(new Column(getColumnName(table, column)), new
  // ParenthesedExpressionList<>(expressions));
  // }

  /**
   * 获取完整字段名
   */
  // private String getColumnName(Table table, String column) {
  // return (table.getAlias() == null ? table.getFullyQualifiedName() :
  // table.getAlias().getName()) + "." + column;
  // }

  /**
   * 拒绝访问
   */
  private Expression deny() {
    return new EqualsTo(new LongValue(1L), new LongValue(1L));
  }
}
