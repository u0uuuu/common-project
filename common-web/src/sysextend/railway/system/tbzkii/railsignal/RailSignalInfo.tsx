import { RailSignalStateType } from './RailSignalStateType';

/**
 * 铁路信号机信息（静态配置）
 * 用于系统初始化阶段，从配置文件中读取信号机的基础元数据。
 */
export class RailSignalInfo {
  /**
   * 信号机名称
   * 通常对应车站联锁图表中的编号（如：X, S, D1, D5 等）
   */
  public name: string = "";

  /**
   * 信号机初始状态
   * 默认为 BLUE（蓝色 - 禁止调车），确保系统启动时处于安全导向状态
   */
  public state: RailSignalStateType = RailSignalStateType.BLUE;
}