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
@EqualsAndHashCode(callSuper = true)
@AutoMapper(target = SysSystemThemeEntity.class)
public class SysSystemThemeUpdateDTO extends SysSystemThemeCreateDTO {
  /**
   * 主题ID
   */
  private Long id;

}
