import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { StorageProviderVO } from "../types/StorageProviderVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends StorageProviderVO {} //视图类

export const storageProviderOption: ModuleOption = {
  //模块名称
  module: "StorageProvider",
  name: "存储位置",

  //API根路径
  apiRootPath: "/api/v1/storage/provider",

  //默认查询方式
  queryType: "page",
};
