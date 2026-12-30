import { RailTrackStateType } from './RailTrackStateType';

/**
 * 铁路轨道（股道）信息
 * 静态配置信息，用于系统初始化、站场建模及容量计算。
 */
export class RailTrackInfo {
  /**
   * 股道名称
   * 对应站场平面图中的线路编号（如：1G, 4G, 到发线等）
   */
  public name: string = "";

  /**
   * 始端道岔名称
   * 轨道起点连接的道岔编号
   */
  public startSwitch: string = "";

  /**
   * 末端道岔名称
   * 轨道终点连接的道岔编号
   */
  public endSwitch: string = "";

  /**
   * 股道有效长度（单位：米）
   * 用于计算列车是否超长或停放位置
   */
  public length: number = 0.0;

  /**
   * 容车数
   * 该轨道最大可容纳的标准车辆数量
   */
  public capacity: number = 0;

  /**
   * 正向信号机名称列表
   * 沿轨道正向运行方向布置的信号机
   */
  public forwardSignalNames: string[] = [];

  /**
   * 逆向信号机名称列表
   * 沿轨道逆向运行方向布置的信号机
   */
  public reverseSignalNames: string[] = [];

  /**
   * 轨道初始状态
   * 默认为 NORMAL（正常/空闲）
   */
  public state: RailTrackStateType = RailTrackStateType.NORMAL;
}