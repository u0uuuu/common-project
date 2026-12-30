/**
 * 铁路轨道状态类型
 */
export enum RailTrackStateType {
  NORMAL = "Normal",    // 正常状态（空闲 / 清晰 / 未占用）
  OCCUPIED = "Occupied", // 占用状态（轨道被车辆/列车占用）
  FAULTY = "Faulty"      // 故障状态（轨道电路故障 / 异常）
}