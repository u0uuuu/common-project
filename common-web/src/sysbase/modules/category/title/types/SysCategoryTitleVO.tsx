import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 视图类-分类标题
 */
export class SysCategoryTitleVO extends BaseVO {
  // ======================================================
  // 业务字段

  /**
   * 分类标题名称
   */
  name: string = "";

  /**
   * 分类标题编码
   */
  code: string = "";

  /** 可选的 Iconify 图标名称。 */
  icon?: string;

  /**
   * 显示顺序
   */
  sort: number = 0;

  /**
   * 状态
   */
  status: number = 1;

  /**
   * 备注
   */
  remark: string = "";

  // ======================================================
}
