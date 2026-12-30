package com.g00d.api.sysbase.modules.file.model.dto;

import java.util.List;
import lombok.Data;

@Data
public class SysFileMoveDTO {
  /**
   * 文件ID列表
   */
  private List<Long> ids;

  /**
   * 目标父ID
   */
  private Long targetParentId;
}
