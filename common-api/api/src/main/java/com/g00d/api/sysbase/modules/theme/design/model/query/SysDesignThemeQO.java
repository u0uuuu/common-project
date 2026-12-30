package com.g00d.api.sysbase.modules.theme.design.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询对象-组件主题
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class SysDesignThemeQO extends BaseQuery {
  /**
   * 主题名称
   */
  private String name;

  /**
   * 主题内容
   */
  private String content;
}
