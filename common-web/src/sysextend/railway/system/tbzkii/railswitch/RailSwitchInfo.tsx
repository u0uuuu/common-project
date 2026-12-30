import type { RailSwitchBranchInfo } from "./RailSwitchBranchInfo";
import { RailSwitchStateType } from "./RailSwitchStateType";

/**
 * 铁路道岔信息（静态配置）
 * 存储从配置文件中读取的道岔基础元数据，用于站场路径计算和 3D 模型初始化。
 */
export class RailSwitchInfo {
  /**
   * 道岔名称
   * 对应站场图中的道岔编号（如：1号道岔、21号道岔）
   */
  public name: string = "";

  /**
   * 当前激活的分支名称
   * 用于记录道岔当前指向的具体路径分支
   */
  public branch: string = "";

  /**
   * 进入方向的股道名称列表
   * 定义了哪些轨道可以通向该道岔（List<String> -> string[]）
   */
  public inTracks: string[] = [];

  /**
   * 离开方向的股道名称列表
   * 定义了道岔可以通往哪些下游轨道
   */
  public outTracks: string[] = [];

  /**
   * 道岔分支详细信息列表
   * 包含每个分支的几何属性、限速等（对应 RailSwitchBranchInfo 数组）
   */
  public branchInfos: RailSwitchBranchInfo[] = [];

  /**
   * 道岔初始状态
   * 默认初始化为 NORMAL（定位/正位）
   */
  public state: RailSwitchStateType = RailSwitchStateType.NORMAL;
}