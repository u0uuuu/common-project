/**
 * 表示道岔或开关类
 * 通常用于描述三条线路或边缘的连接关系
 */
export class XmlSwitch {
  public switchId: number;   // 道岔唯一标识

  // 关联的线路 ID (Lines)
  public line1: number;
  public line2: number;
  public line3: number;

  // 关联的边缘/拓扑边 ID (Edges)
  public edge1: number;
  public edge2: number;
  public edge3: number;

  /**
   * 构造函数
   */
  constructor(
    switchId: number,
    lines: { l1: number; l2: number; l3: number },
    edges: { e1: number; e2: number; e3: number }
  ) {
    this.switchId = switchId;
    this.line1 = lines.l1;
    this.line2 = lines.l2;
    this.line3 = lines.l3;
    this.edge1 = edges.e1;
    this.edge2 = edges.e2;
    this.edge3 = edges.e3;
  }

}