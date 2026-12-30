export interface ModuleOption {
  /**
   * 模块名称
   */
  module: string;

  /**
   * 模块显示名称
   */
  name: string;

  /**
   * 模块根路径
   */
  apiRootPath: string;

  /**
   * 查询类型
   */
  queryType: "page" | "list" | "tree";
}
