import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { AiModelVO } from "../types/AiModelVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends AiModelVO {} //视图类

export const aiModelOption: ModuleOption = {
  //模块名称
  module: "AiModel",
  name: "AI模型",

  //API根路径
  apiRootPath: "/api/v1/ai/model",

  //默认查询方式
  queryType: "list",
};
