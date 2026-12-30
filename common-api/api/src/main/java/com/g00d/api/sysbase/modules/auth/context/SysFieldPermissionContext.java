package com.g00d.api.sysbase.modules.auth.context;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class SysFieldPermissionContext {

  /**
   * 脱敏类型：不脱敏、部分脱敏、不显示、全部星号、md5、sha1、sha256、sha512、base64、hex、url、email、phone、idcard、address
   */
  private String maskStrategy;

  /**
   * 脱敏规则
   */
  private String maskPattern;

  /**
   * 是否可编辑
   */
  private Boolean editable;

}
