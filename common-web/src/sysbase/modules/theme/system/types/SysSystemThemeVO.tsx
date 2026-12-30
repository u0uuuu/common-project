import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 数据库实体-系统主题
 */
export class SysSystemThemeVO extends BaseVO {
  /**
   * 主题名称
   */
  name: string = "";

  /**
   * 分类
   */
  category: string = "";

  /**
   * 主题内容
   */
  content: string = "";

  /**
   * 备注
   */
  remark: string = "";
}
