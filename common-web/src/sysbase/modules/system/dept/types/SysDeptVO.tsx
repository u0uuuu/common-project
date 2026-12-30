import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 视图类-部门
 */
export class SysDeptVO extends BaseVO {
  // ======================================================
  // 业务字段

  /**
   * 父级部门id
   */
  parentId: string = "-1";

  /**
   * 部门名称
   */
  name: string = "";

  /**
   * 部门编码
   */
  code: string = "";

  /**
   * 排序
   */
  sort: number = 0;

  /**
   * 部门描述
   */
  description: string = "";

  /**
   * 部门负责人
   */
  header: string = "";

  /**
   * 部门联系电话
   */
  phone: string = "";

  /**
   * 部门邮箱地址
   */
  mail: string = "";

  /**
   * 状态
   */
  status: number = 0;

  /**
   * 备注
   */
  remark: string = "";

  // ======================================================
  // 附加字段

  /**
   * 状态Loading
   */
  statusLoading: boolean = false;

  /**
   * 子元素
   */
  children: SysDeptVO[] = [];

  // ======================================================
}
