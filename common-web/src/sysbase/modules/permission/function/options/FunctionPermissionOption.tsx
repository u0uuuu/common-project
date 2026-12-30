import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { FunctionPermissionVO } from "../types/FunctionPermissionVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends FunctionPermissionVO {} //视图类

export const functionPermissionOption: ModuleOption = {
  //模块名称
  module: "FunctionPermission",
  name: "功能权限",

  //API根路径
  apiRootPath: "/api/v1/permission/function",

  //默认查询方式
  queryType: "tree",
};
