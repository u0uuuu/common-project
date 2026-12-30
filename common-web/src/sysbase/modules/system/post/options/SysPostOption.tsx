import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { SysPostVO } from "../types/SysPostVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends SysPostVO {} //视图类

export const sysPostOption: ModuleOption = {
  //模块名称
  module: "SysPost",
  name: "岗位",

  //API根路径
  apiRootPath: "/api/v1/system/post",

  //默认查询方式
  queryType: "page",
};
