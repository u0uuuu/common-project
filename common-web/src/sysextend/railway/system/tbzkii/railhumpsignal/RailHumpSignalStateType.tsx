/**
 * RailHumpSignalStateType
 * 驼峰推送/调速信号状态类型（常见于自动化驼峰、溜放速度控制系统）
 */
export enum RailHumpSignalStateType {
  ACCELERATE = "Accelerate",           // 加速（加速推送）
  CONSTANT_SPEED = "Constant Speed",   // 定速（恒速推送）
  DECELERATE = "Decelerate",           // 减速（减速推送）
  STOP = "Stop",                       // 停车
  REVERSE = "Reverse",                 // 后退（倒推/后退信号）
  NO_COASTING = "No Coasting",         // 禁溜（禁止溜放/禁止空挡滑行）
  DETOUR = "Detour"                    // 迂回（绕行/改道）
}