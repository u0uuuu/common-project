import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { SysLoginLogVO } from "../types/SysLoginLogVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends SysLoginLogVO {} //视图类

export const sysLoginLogOption: ModuleOption = {
  //模块名称
  module: "SysLoginLog",
  name: "登录日志",

  //API根路径
  apiRootPath: "/api/v1/log/login",

  //默认查询方式
  queryType: "page",
};
