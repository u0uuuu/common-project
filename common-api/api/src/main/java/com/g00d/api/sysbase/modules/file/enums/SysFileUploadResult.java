package com.g00d.api.sysbase.modules.file.enums;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 文件上传结果
 */

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SysFileUploadResult {
  /**
   * 文件ID
   */
  private String id;

  /**
   * 文件名
   */
  private String name;

  /**
   * 文件URL
   */
  private String url;

}
