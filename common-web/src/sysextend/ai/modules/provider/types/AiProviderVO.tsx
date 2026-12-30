import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 视图类-AI厂商
 */
export class AiProviderVO extends BaseVO {
  // ======================================================
  // 业务字段

  /**
   * 名称
   */
  name: string = "";

  /**
   * 编码
   */
  code: string = "";

  /**
   * API地址
   */
  apiUrl: string = "";

  /**
   * 协议
   */
  protocol: string = "";

  /**
   * 类型: 本地、云端
   */
  type: string = "";

  /**
   * 官网
   */
  website: string = "";

  /**
   * Logo
   */
  logo: string = "";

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

  // ======================================================
  // 附加字段

  /**
   * 状态Loading
   */
  statusLoading: boolean = false;

  // ======================================================
}
