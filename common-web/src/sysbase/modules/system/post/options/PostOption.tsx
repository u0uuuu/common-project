import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { PostVO } from "../types/PostVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends PostVO {} //视图类

export const postOption: ModuleOption = {
  //模块名称
  module: "Post",
  name: "岗位",

  //API根路径
  apiRootPath: "/api/v1/system/post",

  //默认查询方式
  queryType: "page",
};
