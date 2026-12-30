package com.g00d.api.sysextend.ai.tool;

import org.springframework.ai.tool.annotation.Tool;
import org.springframework.ai.tool.annotation.ToolParam;
import org.springframework.stereotype.Component;

@Component
public class UserTools {

  @Tool(description = "根据用户ID查询用户名称。该工具用于用户需要查询某个用户的姓名、用户名等基础信息时调用。输入用户ID，返回对应的用户名字符串。")
  public String getUserNameById(@ToolParam(description = "用户唯一ID，数据库中的用户主键编号") Long id) {
    System.out.println("根据用户ID查询用户名称：" + id);
    return "张三" + id;
  }

}
