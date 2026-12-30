/**
 * 铁路列车任务位置类型
 */
export enum RailTrainTaskPositionType {
  /**
   * 偏移量定位
   * 通常指相对于轨道起点或终点的距离（例如：在 A 轨道 50 米处）
   */
  Offset = "Offset",

  /**
   * 坐标点定位
   * 通常指地图或 3D 场景中的具体坐标 (X, Y, Z)
   */
  Position = "Position",

  /**
   * 无定位
   * 适用于某些不关联具体物理位置的任务（例如：虚拟编组或逻辑任务）
   */
  None = "None"
}