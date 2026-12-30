import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { SysCategoryContentVO } from "../types/SysCategoryContentVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends SysCategoryContentVO {} //视图类

export const sysCategoryContentOption: ModuleOption = {
  //模块名称
  module: "SysCategoryContent",
  name: "分类内容",

  //API根路径
  apiRootPath: "/api/v1/category/content",

  //默认查询方式
  queryType: "tree",
};
