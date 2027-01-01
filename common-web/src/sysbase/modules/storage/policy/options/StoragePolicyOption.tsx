import type { ModuleOption } from "@/sysbase/common/types/ModuleOption";
import { StoragePolicyVO } from "../types/StoragePolicyVO";

//当前页面使用的类，继承自实际的类，用于统一管理
export class VO extends StoragePolicyVO {} //视图类

export const storagePolicyOption: ModuleOption = {
  //模块名称
  module: "StoragePolicy",
  name: "存储策略",

  //API根路径
  apiRootPath: "/api/v1/storage/policy",

  //默认查询方式
  queryType: "page",
};
