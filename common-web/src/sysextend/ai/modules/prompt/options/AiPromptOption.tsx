import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { AiPromptVO } from "../types/AiPromptVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends AiPromptVO {} //视图类

export const aiPromptOption: ModuleOption = {
  //模块名称
  module: "AiPrompt",
  name: "AI提示词",

  //API根路径
  apiRootPath: "/api/v1/ai/prompt",

  //默认查询方式
  queryType: "page",
};
