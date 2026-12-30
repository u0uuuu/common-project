import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 视图类-Saas套餐
 */
export class SaasPlanVO extends BaseVO {
  // ======================================================
  // 业务字段

  /**
   * Saas套餐名称
   */
  name: string = "";

  /**
   * Saas套餐编码
   */
  code: string = "";

  /**
   * Saas套餐类型
   */
  type: string = "";

  /**
   * 用户数限制
   */
  userLimit: string = "";

  /**
   * 部门数限制
   */
  deptLimit: string = "";

  /**
   * 岗位数限制
   */
  postLimit: string = "";

  /**
   * 角色数限制
   */
  roleLimit: string = "";

  /**
   * Saas套餐价格
   */
  price: string = "";

  /**
   * 状态,0停用1启用
   */
  status: number = 0;

  /**
   * 备注
   */
  remark: string = "";

  // ======================================================
  // 关联字段

  /**
   * 权限列表
   */
  permissions: string[] = [];

  // ======================================================
  // 附加字段

  /**
   * 状态Loading
   */
  statusLoading: boolean = false;

  // ======================================================
}
