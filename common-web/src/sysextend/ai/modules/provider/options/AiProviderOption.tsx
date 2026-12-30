import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { AiProviderVO } from "../types/AiProviderVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends AiProviderVO {} //视图类

export const aiProviderOption: ModuleOption = {
  //模块名称
  module: "AiProvider",
  name: "AI厂商",

  //API根路径
  apiRootPath: "/api/v1/ai/provider",

  //默认查询方式
  queryType: "page",
};
