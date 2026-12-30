import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { SysFieldPermissionVO } from "../types/SysFieldPermissionVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends SysFieldPermissionVO {} //视图类

export const sysFieldPermissionOption: ModuleOption = {
  //模块名称
  module: "SysFieldPermission",
  name: "字段权限",

  //API根路径
  apiRootPath: "/api/v1/permission/field",

  //默认查询方式
  queryType: "page",
};
