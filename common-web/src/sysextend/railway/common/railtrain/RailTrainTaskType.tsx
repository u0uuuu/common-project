/**
 * 铁路列车任务类型
 * 定义了列车在系统中的核心作业行为
 */
export enum RailTrainTaskType {
  /** 入港 / 进站 */
  RailTrainInPort = "RailTrainInPort",
  
  /** 出港 / 出站 */
  RailTrainOutPort = "RailTrainOutPort",
  
  /** 生成列车源（通常用于初始化或从车库产生列车） */
  RailTrainSource = "RailTrainSource",
  
  /** 移动至（普通运行任务） */
  RailTrainMoveTo = "RailTrainMoveTo",
  
  /** 连挂作业（两列车合并为一列） */
  RailTrainCouple = "RailTrainCouple",
  
  /** 解挂作业（一列车分解为多列，常用于驼峰溜放） */
  RailTrainDecouple = "RailTrainDecouple",
  
  /** 销毁 / 移除列车（任务完成或列车离开管辖范围） */
  RailTrainDispose = "RailTrainDispose"
}