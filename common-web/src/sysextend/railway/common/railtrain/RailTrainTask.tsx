import type { RailCarInfo } from "../RailCar/RailCarInfo";
import type { RailTrainTaskPositionType } from "./RailTrainTaskPositionType";
import type { RailTrainTaskType } from "./RailTrainTaskType";

/**
 * 铁路列车任务
 */
export interface RailTrainTask {
  //任务id
  id: string;

  //任务描述
  description: string;

  //列车名称
  name: string;

  //分解合并列车1名称
  name1: string;

  //分解合并列车2名称
  name2: string;

  //任务类型
  type: RailTrainTaskType;

  //位置类型
  positionType: RailTrainTaskPositionType;

  //目标位置
  position: string;

  //目标轨道
  track: string;

  //距离轨道端点距离 (double -> number)
  offset: number;

  /**
   * 轨道端点方向: true末端, false始端
   */
  offsetDirection: boolean;

  /**
   * 列车基准点: true头部, false尾部
   */
  trainDirection: boolean;

  /**
   * 分离方向: true为头部分离, false为尾部分离
   */
  decoupleDirection: boolean;

  //分离数量
  decoupleCount: number;

  /**
   * 运行方向: true正向, false反向
   */
  runDirection: boolean;

  /**
   * 运行径路 (List<String> -> string[])
   */
  runPath: string[];

  /**
   * 车厢参数 (List<RailCarInfo> -> RailCarInfo[])
   */
  carInfos: RailCarInfo[];

  //巡航速度
  speed: number;

  //加速度
  acc: number;

  //减速度
  dec: number;
}