package com.g00d.api.sysbase.modules.theme.system.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.g00d.api.sysbase.common.model.entity.BaseEntity;
import com.g00d.api.sysbase.modules.theme.system.model.vo.SysSystemThemeVO;

import io.github.linpeilie.annotations.AutoMapper;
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
@AutoMapper(target = SysSystemThemeVO.class)
@TableName("sysbase_theme_system")
public class SysSystemThemeEntity extends BaseEntity {

  /**
   * 主题名称
   */
  private String name;

  /**
   * 分类
   */
  private Long category;

  /**
   * 主题内容
   */
  private String content;

  /**
   * 备注
   */
  private String remark;

}
