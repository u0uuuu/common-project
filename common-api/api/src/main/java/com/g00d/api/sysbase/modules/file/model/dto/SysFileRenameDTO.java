package com.g00d.api.sysbase.modules.file.model.dto;

import lombok.Data;

/**
 * 重命名BO
 */

@Data
public class SysFileRenameDTO {
  /**
   * 文件ID
   */
  private Long id;

  /**
   * 新名称
   */
  private String name;

}
