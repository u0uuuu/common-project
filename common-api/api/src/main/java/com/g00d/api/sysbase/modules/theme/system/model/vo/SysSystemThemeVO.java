package com.g00d.api.sysbase.modules.theme.system.model.vo;

import com.g00d.api.sysbase.common.model.vo.BaseVO;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldInfo;
import com.g00d.api.sysbase.modules.permission.field.annotation.SysFieldPermission;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 数据库实体-系统主题
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@SysFieldPermission(value = "SysSystemTheme", desc = "系统主题")
public class SysSystemThemeVO extends BaseVO {
  /**
   * 名称
   */
  @FieldInfo("名称")
  private String name;

  /**
   * 分类
   */
  @FieldInfo("分类")
  private Long category;

  /**
   * 内容
   */
  @FieldInfo("内容")
  private String content;

  /**
   * 备注
   */
  @FieldInfo("备注")
  private String remark;

}
