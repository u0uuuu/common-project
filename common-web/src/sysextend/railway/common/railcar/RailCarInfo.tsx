/**
 * 铁路车厢信息
 * 动态信息，用于生成列车任务
 */
export class RailCarInfo {
  /**
   * 车厢名字
   */
  public name: string = "";

  /**
   * 显示文字
   */
  public text: string = "";

  /**
   * 车厢类型
   */
  public type: number = 0;

  /**
   * 车厢方向: true 正向, false 反向
   */
  public direction: boolean = true;
  
}