import { RailPedalStateType } from './RailPedalStateType';

/**
 * 踏板状态
 * 动态信息，用于返回连锁系统
 */
export class RailPedalState {
  /**
   * 踏板名称
   */
  public name: string = "";

  /**
   * 踏板计轴数
   */
  public axleCount: number = 0;

  /**
   * 踏板状态
   * 默认初始化为正常状态
   */
  public state: RailPedalStateType = RailPedalStateType.NORMAL;
}