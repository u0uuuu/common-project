import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { LoginLogVO } from "../types/LoginLogVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends LoginLogVO {} //视图类

export const loginLogOption: ModuleOption = {
  //模块名称
  module: "LoginLog",
  name: "登录日志",

  //API根路径
  apiRootPath: "/api/v1/log/login",

  //默认查询方式
  queryType: "page",
};
