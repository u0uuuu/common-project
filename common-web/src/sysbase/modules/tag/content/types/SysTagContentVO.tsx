import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 视图类-标签内容
 */
export class SysTagContentVO extends BaseVO {
  // ======================================================
  // 业务字段

  /**
   * 标签内容名称
   */
  name: string = "";

  /**
   * 标签内容编码
   */
  code: string = "";

  /** 可选的 Iconify 图标名称。 */
  icon?: string;

  /** 标签颜色，字段不可见时不返回。 */
  color?: string;

  /** 所属标题编码，在当前租户内关联标签标题。 */
  titleCode: string = "";

  /** 上级内容主键，字符串避免长整型精度丢失。 */
  parentId: string = "0";

  /** 仅树形查询返回下级内容。 */
  children?: SysTagContentVO[];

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
