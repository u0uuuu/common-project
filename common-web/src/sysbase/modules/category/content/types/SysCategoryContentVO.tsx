import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 视图类-分类内容
 */
export class SysCategoryContentVO extends BaseVO {
  // ======================================================
  // 业务字段

  /**
   * 分类内容名称
   */
  name: string = "";

  /**
   * 分类内容编码
   */
  code: string = "";

  /** 可选的 Iconify 图标名称。 */
  icon?: string;

  /** 所属标题编码，在当前租户内关联分类标题。 */
  titleCode: string = "";

  /** 上级内容主键，字符串避免长整型精度丢失。 */
  parentId: string = "0";

  /** 仅树形查询返回下级内容。 */
  children?: SysCategoryContentVO[];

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
