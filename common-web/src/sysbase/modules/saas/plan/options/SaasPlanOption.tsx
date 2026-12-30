import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { SaasPlanVO } from "../types/SaasPlanVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends SaasPlanVO {} //视图类

export const saasPlanOption: ModuleOption = {
  //模块名称
  module: "SaasPlan",
  name: "Saas套餐",

  //API根路径
  apiRootPath: "/api/v1/saas/plan",

  //默认查询方式
  queryType: "page",
};
