import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { SysDesignThemeVO } from "../types/SysDesignThemeVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends SysDesignThemeVO {} //视图类

export const sysDesignThemeOption: ModuleOption = {
  //模块名称
  module: "SysDesignTheme",
  name: "设计主题",

  //API根路径
  apiRootPath: "/api/v1/theme/design",

  //默认查询方式
  queryType: "page",
};
