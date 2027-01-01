import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { ConfigApi } from "../api/ConfigApi";
import { ConfigVO } from "../types/ConfigVO";

// 当前页面使用的视图类
export class VO extends ConfigVO {}

export const configOption: ModuleOption = {
  // 模块名称及权限标识
  module: "Config",
  name: "配置",
  // API 根路径
  apiRootPath: ConfigApi.rootPath,
  // 默认分页查询
  queryType: "page",
};
