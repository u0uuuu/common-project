import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 视图类-Saas租户
 */
export class SaasTenantVO extends BaseVO {
  // ======================================================
  // 业务字段

  /**
   * Saas租户名称
   */
  name: string = "";

  /**
   * Saas租户编码
   */
  code: string = "";

  /**
   * 联系人
   */
  contactName: string = "";

  /**
   * 联系电话
   */
  contactPhone: string = "";

  /**
   * 联系邮箱
   */
  contactEmail: string = "";

  /**
   * Logo
   */
  logo: string = "";

  /**
   * 企业名称
   */
  companyName: string = "";

  /**
   * 企业简称
   */
  companyShortName: string = "";

  /**
   * 社会信用代码
   */
  creditCode: string = "";

  /**
   * 过期时间
   */
  expireTime: string = "";

  /**
   * 状态
   */
  status: number = 0;

  /**
   * 停用原因
   */
  reason: string = "";

  /**
   * Saas套餐
   */
  planId: string = "";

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
