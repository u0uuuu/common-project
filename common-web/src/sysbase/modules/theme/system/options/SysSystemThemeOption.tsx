import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { SysSystemThemeVO } from "../types/SysSystemThemeVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends SysSystemThemeVO {} //视图类

export const sysSystemThemeOption: ModuleOption = {
  //模块名称
  module: "SysSystemTheme",
  name: "系统主题",

  //API根路径
  apiRootPath: "/api/v1/theme/system",

  //默认查询方式
  queryType: "page",
};
