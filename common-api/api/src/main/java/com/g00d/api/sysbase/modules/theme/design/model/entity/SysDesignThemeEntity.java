package com.g00d.api.sysbase.modules.theme.design.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.g00d.api.sysbase.common.model.entity.BaseEntity;
import com.g00d.api.sysbase.modules.theme.design.model.vo.SysDesignThemeVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 数据库实体-组件主题
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysDesignThemeVO.class)
@TableName("sysbase_theme_design")
public class SysDesignThemeEntity extends BaseEntity {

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
