import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { SysDeptVO } from "../types/SysDeptVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends SysDeptVO {} //视图类

export const sysDeptOption: ModuleOption = {
  //模块名称
  module: "SysDept",
  name: "部门",

  //API根路径
  apiRootPath: "/api/v1/system/dept",

  //默认查询方式
  queryType: "tree",
};
