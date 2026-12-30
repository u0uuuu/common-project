package com.g00d.api.sysbase.modules.theme.system.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询对象-系统主题
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class SysSystemThemeQO extends BaseQuery {
  /**
   * 主题名称
   */
  private String name;

  /**
   * 主题内容
   */
  private String content;
}
