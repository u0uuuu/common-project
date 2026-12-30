import { RailPedalStateType } from './RailPedalStateType';

/**
 * 铁路踏板信息（静态配置）
 * 用于系统初始化阶段，从配置文件中读取踏板的基础元数据。
 */
export class RailPedalInfo {
  /**
   * 踏板名称
   * 通常对应物理位置编号（如：P101, P102）
   */
  public name: string = "";

  /**
   * 踏板初始状态
   * 定义踏板在系统启动时的默认显示，通常初始化为 NORMAL（正常）
   */
  public state: RailPedalStateType = RailPedalStateType.NORMAL;
}