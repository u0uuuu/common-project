import { RailRetarderStateType } from './RailRetarderStateType';

/**
 * 减速器状态
 * 动态信息，用于返回连锁系统
 */
export class RailRetarderState {
  /**
   * 减速器名称
   */
  public name: string = "";

  /**
   * 定速模式: 'auto' (自动定速)、'manual' (人工定速)
   * 这里使用字面量类型联合，比单纯的 string 更安全
   */
  public speedMode: "auto" | "manual" = "auto";

  /**
   * 目标速度 (单位通常为 m/s)
   */
  public armSpeed: number = 0.0;

  /**
   * 出口速度
   */
  public outSpeed: number = 0.0;

  /**
   * 减速器状态
   * 默认初始化为缓解状态
   */
  public state: RailRetarderStateType = RailRetarderStateType.RELEASED;
}