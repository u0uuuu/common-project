package com.g00d.api.sysbase.modules.theme.system.model.dto;

import com.g00d.api.sysbase.modules.theme.system.model.entity.SysSystemThemeEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysSystemThemeEntity.class)
public class SysSystemThemeCreateDTO {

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
