import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { SysModulePermissionVO } from "../types/SysModulePermissionVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends SysModulePermissionVO {} //视图类

export const sysModulePermissionOption: ModuleOption = {
  //模块名称
  module: "SysModulePermission",
  name: "模块权限",

  //API根路径
  apiRootPath: "/api/v1/permission/module",

  //默认查询方式
  queryType: "tree",
};
