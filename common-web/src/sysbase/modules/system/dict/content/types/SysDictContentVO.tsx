import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 视图类-字典内容
 */
export class SysDictContentVO extends BaseVO {
  // ======================================================
  // 业务字段

  /**
   * 父级id
   */
  parentId: string = "-1";

  /**
   * 字典内容名称
   */
  name: string = "";

  /**
   * 字典内容值
   */
  value: string = "";

  /**
   * 字典内容编码
   */
  code: string = "";

  /**
   * 字典内容样式
   */
  style: string = "";

  /**
   * 显示顺序
   */
  sort: number = 0;

  /**
   * 状态,0停用1启用
   */
  status: number = 0;

  /**
   * 是否默认
   */
  defaultFlag: number = 0;

  /**
   * 备注
   */
  remark: string = "";

  // ======================================================
  // 关联字段

  /**
   * 字典标题编码
   */
  dictCode: string = "";

  /**
   * 子级
   */
  children: SysDictContentVO[] = [];

  // ======================================================
  // 附加字段

  /**
   * 状态Loading
   */
  statusLoading: boolean = false;
  // ======================================================
}
