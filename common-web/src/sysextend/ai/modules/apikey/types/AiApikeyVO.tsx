import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 视图类-AI密钥
 */
export class AiApikeyVO extends BaseVO {
  // ======================================================
  // 业务字段

  /**
   * 名称
   */
  name: string = "";

  /**
   * 厂商Id
   */
  providerId: string = "";

  /**
   * API密钥
   */
  apiKey: string = "";

  /**
   * 排序
   */
  sort: number = 0;

  /**
   * 默认
   */
  defaultFlag: number = 0;

  /**
   * 状态
   */
  status: number = 0;

  /**
   * 备注
   */
  remark: string = "";

  // ======================================================
  // 关联字段

  /**
   * 厂商名称
   */
  providerName: string = "";

  // ======================================================
  // 附加字段

  /**
   * 状态Loading
   */
  statusLoading: boolean = false;

  // ======================================================
}
