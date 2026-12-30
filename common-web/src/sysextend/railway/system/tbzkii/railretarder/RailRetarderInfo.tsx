import { RailRetarderStateType } from './RailRetarderStateType';

/**
 * 铁路减速器信息（静态配置）
 * 用于系统初始化阶段，从配置文件中读取减速器的基础元数据。
 */
export class RailRetarderInfo {
  /**
   * 减速器名称
   * 对应驼峰调车场中的减速器编号（如：1T, 2T）
   */
  public name: string = "";

  /**
   * 减速器初始状态
   * 默认为 RELEASED（缓解/开启状态），确保系统初始化时车辆可以通行
   */
  public state: RailRetarderStateType = RailRetarderStateType.RELEASED;
}