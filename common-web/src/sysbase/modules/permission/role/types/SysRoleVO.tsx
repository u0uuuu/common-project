import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 视图类-角色
 */
export class SysRoleVO extends BaseVO {
  // ======================================================
  // 业务字段

  /**
   * 父级id
   */
  parentId: string = "";

  /**
   * 角色名称
   */
  name: string = "";

  /**
   * 角色编码
   */
  code: string = "";

  /**
   * 角色类型
   */
  type: string = "";

  /**
   * 显示顺序
   */
  sort: number = 0;

  /**
   * 数据范围
   */
  dataScope: string = "";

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
   * 模块权限id列表
   */
  permissions: string[] = [];

  /**
   * 部门id列表
   */
  depts: string[] = [];

  /**
   * 子元素
   */
  children: SysRoleVO[] = [];

  // ======================================================
  // 附加字段

  /**
   * 状态Loading
   */
  statusLoading: boolean = false;

  // ======================================================
}
