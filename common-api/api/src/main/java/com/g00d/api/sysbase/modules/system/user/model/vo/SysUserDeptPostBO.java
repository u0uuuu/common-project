package com.g00d.api.sysbase.modules.system.user.model.vo;

import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.modules.system.user.model.entity.SysUserDeptPostEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.Data;

@Data
@AutoMapper(target = SysUserDeptPostEntity.class)
public class SysUserDeptPostBO {

  /**
   * 部门id
   */
  @JsonSerialize(using = ToStringSerializer.class)
  private Long deptId;

  /**
   * 部门路径
   */
  private String deptPath;

  /**
   * 岗位id
   */
  @JsonSerialize(using = ToStringSerializer.class)
  private Long postId;

  /**
   * 岗位名称
   */
  private String postName;

}