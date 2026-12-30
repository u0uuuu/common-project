import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { DictTitleVO } from "../types/DictTitleVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends DictTitleVO {} //视图类

export const dictTitleOption: ModuleOption = {
  //模块名称
  module: "DictTitle",
  name: "字典标题",

  //API根路径
  apiRootPath: "/api/v1/system/dict/title",

  //默认查询方式
  queryType: "list",
};
