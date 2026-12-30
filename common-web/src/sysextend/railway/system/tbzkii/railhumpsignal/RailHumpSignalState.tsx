import { RailHumpSignalStateType } from './RailHumpSignalStateType';

/**
 * 驼峰信号机状态
 * 动态信息，用于返回连锁系统
 */
export class RailHumpSignalState {
  /**
   * 信号机名称
   */
  public name: string = "";

  /**
   * 信号机状态
   * 默认初始化为 STOP (停车)
   */
  public state: RailHumpSignalStateType = RailHumpSignalStateType.STOP;
}