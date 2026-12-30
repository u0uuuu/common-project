import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 视图类-字段权限
 */
export class SysFieldPermissionVO extends BaseVO {
  // ======================================================
  // 业务字段

  /**
   * 目标类型：租户、用户、角色、部门、岗位
   */
  targetType: string = "";

  /**
   * 目标id：租户id、用户id、角色id、部门id、岗位id
   */
  targetId: string = "";

  /**
   * 模块名称：租户、用户、角色、部门、岗位
   */
  module: string = "";

  /**
   * 模块字段名称
   */
  field: string = "";

  /**
   * 脱敏类型：不脱敏、部分脱敏、不显示、全部星号、md5、sha1、sha256、sha512、base64、hex、url、email、phone、idcard、address
   */
  strategy: string = "";

  /**
   * 脱敏规则
   */
  pattern: string = "";

  /**
   * 是否可编辑
   */
  editable: boolean = false;

  /**
   * 优先级
   */
  priority: number = 0;

  /**
   * 状态
   */
  status: number = 0;

  /**
   * 描述
   */
  description: string = "";

  /**
   * 备注
   */
  remark: string = "";

  // ======================================================
  // 关联字段

  // ======================================================
  // 附加字段

  /**
   * 目标名称
   */
  targetName: string = "";

  /**
   * 状态Loading
   */
  statusLoading: boolean = false;

  // ======================================================
}
