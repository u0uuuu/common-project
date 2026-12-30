import { RailHumpSignalStateType } from './RailHumpSignalStateType';

/**
 * 铁路驼峰信号机信息（静态配置）
 * 用于系统初始化阶段，从配置文件中读取信号机的基础元数据。
 */
export class RailHumpSignalInfo {
  /**
   * 信号机名称
   * 对应站场平面图中的编号（如：H1, H2）
   */
  public name: string = "";

  /**
   * 信号机初始状态
   * 定义信号机在系统启动时的默认显示，通常初始化为 STOP（停车）
   */
  public state: RailHumpSignalStateType = RailHumpSignalStateType.STOP;
}