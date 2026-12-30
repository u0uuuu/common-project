import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { SysOnlineUserVO } from "../types/SysOnlineUserVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends SysOnlineUserVO {} //视图类

export const sysOnlineUserOption: ModuleOption = {
  //模块名称
  module: "SysOnlineUser",
  name: "在线用户",

  //API根路径
  apiRootPath: "/api/v1/monitor/online-user",

  //默认查询方式
  queryType: "QueryList",
};
