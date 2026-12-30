import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { SysRoleVO } from "../types/SysRoleVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends SysRoleVO {} //视图类

export const sysRoleOption: ModuleOption = {
  //模块名称
  module: "SysRole",
  name: "角色",

  //API根路径
  apiRootPath: "/api/v1/system/role",

  //默认查询方式
  queryType: "page",
};
