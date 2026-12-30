import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { SysTagTitleVO } from "../types/SysTagTitleVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends SysTagTitleVO {} //视图类

export const sysTagTitleOption: ModuleOption = {
  //模块名称
  module: "SysTagTitle",
  name: "标签标题",

  //API根路径
  apiRootPath: "/api/v1/tag/title",

  //默认查询方式
  queryType: "page",
};
