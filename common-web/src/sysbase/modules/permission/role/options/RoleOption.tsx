import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { RoleVO } from "../types/RoleVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends RoleVO {} //视图类

export const roleOption: ModuleOption = {
  //模块名称
  module: "Role",
  name: "角色",

  //API根路径
  apiRootPath: "/api/v1/permission/role",

  //默认查询方式
  queryType: "page",
};
