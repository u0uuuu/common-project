package com.g00d.api.sysbase.modules.file.model.dto;

import org.springframework.web.multipart.MultipartFile;

import lombok.Data;

/**
 * 上传
 */

@Data
public class SysFileUploadDTO {
  /**
   * 文件
   */
  private MultipartFile file;

  /**
   * 目标父ID
   */
  private Long targetParentId;
}
