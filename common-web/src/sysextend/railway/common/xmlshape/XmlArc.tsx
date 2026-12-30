/**
 * 表示空间中的圆弧类
 */
export class XmlArc {
  // 基本属性
  public ArcID: number;     // 圆弧唯一标识
  
  // 圆心坐标 (Center)
  public x: number;
  public y: number;
  public z: number;

  // 起点坐标 (Start Point)
  public x0: number;
  public y0: number;
  public z0: number;

  // 终点坐标 (End Point)
  public x1: number;
  public y1: number;
  public z1: number;

  // 几何参数
  public r: number;         // 半径 (Radius)
  public sta: number;       // 起始角 (Start Angle)，通常以度或弧度表示
  public swa: number;       // 扫掠角 (Sweep Angle / Delta Angle)

  /**
   * 构造函数
   */
  constructor(
    arcId: number,
    center: { x: number; y: number; z: number },
    start: { x: number; y: number; z: number },
    end: { x: number; y: number; z: number },
    r: number,
    sta: number,
    swa: number
  ) {
    this.ArcID = arcId;
    this.x = center.x;
    this.y = center.y;
    this.z = center.z;
    this.x0 = start.x;
    this.y0 = start.y;
    this.z0 = start.z;
    this.x1 = end.x;
    this.y1 = end.y;
    this.z1 = end.z;
    this.r = r;
    this.sta = sta;
    this.swa = swa;
  }

}