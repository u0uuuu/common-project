/**
 * 铁路信号机状态类型
 */
export enum RailSignalStateType {
  RED = "Red",       // 红色 - 停车 / 禁止
  WHITE = "White",   // 白色（月白色） - 准许调车 / 允许某些推送
  GREEN = "Green",   // 绿色 - 按规定速度运行 / 通行
  YELLOW = "Yellow", // 黄色 - 注意 / 减速 / 预告停车
  BLUE = "Blue"      // 蓝色 - 禁止调车
}