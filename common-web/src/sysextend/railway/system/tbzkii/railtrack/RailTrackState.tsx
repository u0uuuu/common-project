import { RailTrackStateType } from "./RailTrackStateType";

/**
 * 铁路轨道状态
 * 动态信息，用于返回连锁系统
 */
export class RailTrackState {
  /**
   * 轨道名称
   */
  public name: string = "";

  /**
   * 容车数（可容纳车辆数）
   */
  public carCapacity: number = 0;
  
  /**
   * 当前车辆数
   */
  public carCount: number = 0;
  
  /**
   * 轨道状态
   */
  public state: RailTrackStateType = RailTrackStateType.NORMAL;
}