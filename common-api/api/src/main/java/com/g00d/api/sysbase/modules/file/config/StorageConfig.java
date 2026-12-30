package com.g00d.api.sysbase.modules.file.config;

import lombok.Data;

@Data
public class StorageConfig {

  /**
   * 存储类型: 01-本地存储(LOCAL), 02-S3存储(S3)
   */
  private String type;

  /**
   * 本地存储路径
   */
  private String localPath;

  /**
   * S3存储ID
   */
  private String appId;

  /**
   * S3存储密钥
   */
  private String appSecret;

  /**
   * S3存储桶名称
   */
  private String bucket;

}
