import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { FileVO } from "../types/FileVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends FileVO {} //视图类

export const fileOption: ModuleOption = {
  //模块名称
  module: "File",
  name: "文件",

  //API根路径
  apiRootPath: "/api/v1/file",

  //默认查询方式
  queryType: "page",
};
