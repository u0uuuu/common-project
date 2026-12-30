/**
 * 视图基类
 */
export class BaseVO {
  /**
   * 主键id
   */
  id: string = "";

  /**
   * 创建时间
   */
  createTime: string = "";

  /**
   * 创建人
   */
  createBy: string = "";

  /**
   * 创建人名称
   */
  createByName: string = "";

  /**
   * 更新时间
   */
  updateTime: string = "";

  /**
   * 更新人
   */
  updateBy: string = "";

  /**
   * 更新人名称
   */
  updateByName: string = "";

  /**
   * 租户id
   */
  tenantId: string = "";

  /**
   * 租户名称
   */
  tenantName: string = "";
}
