import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { AiConversationVO } from "../types/AiConversationVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends AiConversationVO {} //视图类

export const aiConversationOption: ModuleOption = {
  //模块名称
  module: "AiConversation",
  name: "AI会话",

  //API根路径
  apiRootPath: "/api/v1/ai/conversation",

  //默认查询方式
  queryType: "page",
};
