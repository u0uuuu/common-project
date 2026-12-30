import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { OperateLogVO } from "../types/OperateLogVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends OperateLogVO {} //视图类

export const operateLogOption: ModuleOption = {
  //模块名称
  module: "OperateLog",
  name: "操作日志",

  //API根路径
  apiRootPath: "/api/v1/log/operate",

  //默认查询方式
  queryType: "page",
};
