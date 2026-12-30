import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { SysUserVO } from "../types/SysUserVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends SysUserVO {} //视图类

export const sysUserOption: ModuleOption = {
  //模块名称
  module: "SysUser",
  name: "用户",

  //API根路径
  apiRootPath: "/api/v1/system/user",

  //默认查询方式
  queryType: "page",
};
