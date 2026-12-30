package com.g00d.api.sysbase.modules.system.dict.title.model.dto;

import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.modules.system.dict.title.model.entity.SysDictTitleEntity;

import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 业务类-更新字典标题
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysDictTitleEntity.class)
public class SysDictTitleUpdateDTO extends SysDictTitleCreateDTO {

  // ======================================================
  // 附加字段

  /**
   * 主键id
   */
  @JsonSerialize(using = ToStringSerializer.class)
  private Long id;
  // ======================================================

}
