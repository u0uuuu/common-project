import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { SaasTenantVO } from "../types/SaasTenantVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends SaasTenantVO {} //视图类

export const saasTenantOption: ModuleOption = {
  //模块名称
  module: "SaasTenant",
  name: "Saas租户",

  //API根路径
  apiRootPath: "/api/v1/saas/tenant",

  //默认查询方式
  queryType: "page",
};
