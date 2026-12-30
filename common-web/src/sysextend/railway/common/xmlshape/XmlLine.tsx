export class XmlLine {

  /** 线段的唯一标识符 */
  LineID: number;
  
  /** 起点 X 坐标 */
  x0: number;

  /** 起点 Y 坐标 */
  y0: number;

  /** 起点 Z 坐标 */
  z0: number;

  /** 终点 X 坐标 */
  x1: number;

  /** 终点 Y 坐标 */
  y1: number;

  /** 终点 Z 坐标 */
  z1: number;

  constructor(lineID: number, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) {
    this.LineID = lineID;
    this.x0 = x0;
    this.y0 = y0;
    this.z0 = z0;
    this.x1 = x1;
    this.y1 = y1;
    this.z1 = z1;
  }

}