import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 视图类-岗位
 */
export class SysPostVO extends BaseVO {
  // ======================================================
  // 业务字段

  /**
   * 岗位名称
   */
  name: string = "";

  /**
   * 岗位编码
   */
  code: string = "";

  /**
   * 岗位类型
   */
  type: string = "";

  /**
   * 显示顺序
   */
  sort: number = 0;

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

  // ======================================================
}
