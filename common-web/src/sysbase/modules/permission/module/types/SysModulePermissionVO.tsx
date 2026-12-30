import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 视图类-模块权限
 */
export class SysModulePermissionVO extends BaseVO {
  // ======================================================
  // 业务字段

  /**
   * 父级id
   */
  parentId: string = "";

  /**
   * 名称
   */
  name: string = "";

  /**
   * 图标
   */
  icon: string = "";

  /**
   * 类型：目录、页面、页面元素、后端接口、内链、外链
   */
  type: string = "";

  /**
   * 模块名称
   */
  module: string = "";

  /**
   * 权限标识
   */
  permission: string = "";

  /**
   * 路由地址
   */
  route: string = "";

  /**
   * 路由参数
   */
  routeParam: string = "";

  /**
   * 链接地址
   */
  link: string = "";

  /**
   * 显示顺序
   */
  sort: number = 0;

  /**
   * 是否缓存
   */
  cache: boolean = false;

  /**
   * 是否显示
   */
  visible: boolean = false;

  /**
   * 进场动画
   */
  enterAnimate: string = "";

  /**
   * 离场动画
   */
  leaveAnimate: string = "";

  /**
   * 是否显示动画
   */
  showAnimate: boolean = false;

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
   * 子元素
   */
  children: SysModulePermissionVO[] = [];

  /**
   * 状态Loading
   */
  statusLoading: boolean = false;

  // ======================================================
}
