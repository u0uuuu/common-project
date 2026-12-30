import { BaseVO } from "@/sysbase/common/types/BaseVO";
import { SysUserRole } from "./SysUserRole";
import { SysUserDeptPost } from "./SysUserDeptPost";

/**
 * 视图类-用户
 */
export class SysUserVO extends BaseVO {
  // ======================================================
  // 业务字段

  /**
   * 用户名
   */
  username: string = "";

  /**
   * 用户类型
   */
  type: string = "";

  /**
   * 密码
   */
  password: string = "";

  /**
   * 昵称
   */
  nickname: string = "";

  /**
   * 用户头像
   */
  avatar: string = "";

  /**
   * 性别,0女1男
   */
  sex: number = 0;

  /**
   * 邮箱
   */
  mail: string = "";

  /**
   * 手机号
   */
  mobile: string = "";

  /**
   * 出生日期
   */
  birthday: string = "";

  /**
   * 状态,0停用1启用
   */
  status: number = 0;

  /**
   * 备注
   */
  remark: string = "";

  /**
   * 登录次数
   */
  loginCount: string = "";

  /**
   * 上次登录时间
   */
  lastLoginTime: string = "";

  /**
   * 上次登录时间
   */
  lastLoginIp: string = "";

  /**
   * 密码修改时间
   */
  passwordUpdateTime: string = "";

  // ======================================================
  // 关联字段

  /**
   * 用户角色
   */
  roles: SysUserRole[] = [];

  /**
   * 用户部门岗位
   */
  deptPosts: SysUserDeptPost[] = [];

  // ======================================================
  // 附加字段

  /**
   * 状态Loading
   */
  statusLoading: boolean = false;

  // ======================================================
}
