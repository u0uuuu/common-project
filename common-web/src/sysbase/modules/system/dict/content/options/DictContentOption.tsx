import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { DictContentVO } from "../types/DictContentVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends DictContentVO {} //视图类

export const dictContentOption: ModuleOption = {
  //模块名称
  module: "DictContent",
  name: "字典内容",

  //API根路径
  apiRootPath: "/api/v1/system/dict/content",

  //默认查询方式
  queryType: "tree",
};
