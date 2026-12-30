import { RailSignalStateType } from './RailSignalStateType';

/**
 * 信号机状态
 * 动态信息，用于返回连锁系统
 */
export class RailSignalState {
  /**
   * 信号机名称
   */
  public name: string = "";

  /**
   * 信号机状态
   * 默认初始化为蓝色（禁止调车）
   */
  public state: RailSignalStateType = RailSignalStateType.BLUE;
}