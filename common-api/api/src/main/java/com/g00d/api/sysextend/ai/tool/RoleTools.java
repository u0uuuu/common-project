package com.g00d.api.sysextend.ai.tool;

import org.springframework.ai.tool.annotation.Tool;
import org.springframework.ai.tool.annotation.ToolParam;
import org.springframework.stereotype.Component;

@Component
public class RoleTools {
  @Tool(description = "根据角色ID查询角色名称。该工具用于查询系统中的角色信息，例如管理员、普通用户等角色名称。输入角色ID，返回对应的角色名称字符串。")
  public String getRoleById(@ToolParam(description = "角色唯一ID，数据库中的角色主键编号") Long id) {
    System.out.println("根据角色ID查询角色名称：" + id);
    return "管理员" + id;
  }
}
