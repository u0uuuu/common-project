import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { AiApikeyVO } from "../types/AiApikeyVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends AiApikeyVO {} //视图类

export const aiApikeyOption: ModuleOption = {
  //模块名称
  module: "AiApikey",
  name: "AI密钥",

  //API根路径
  apiRootPath: "/api/v1/ai/apikey",

  //默认查询方式
  queryType: "page",
};
