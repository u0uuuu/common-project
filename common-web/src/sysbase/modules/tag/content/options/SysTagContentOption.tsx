import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { SysTagContentVO } from "../types/SysTagContentVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends SysTagContentVO {} //视图类

export const sysTagContentOption: ModuleOption = {
  //模块名称
  module: "SysTagContent",
  name: "标签内容",

  //API根路径
  apiRootPath: "/api/v1/tag/content",

  //默认查询方式
  queryType: "tree",
};
