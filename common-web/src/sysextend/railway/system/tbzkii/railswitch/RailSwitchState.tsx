import { RailSwitchStateType } from './RailSwitchStateType';

/**
 * 道岔状态
 * 动态信息，由联锁系统返回，用于实时更新站场图中道岔的显示效果。
 */
export class RailSwitchState {
  /**
   * 道岔名称
   * 用于唯一标识站场中的道岔（如："No.15", "1-3P"）
   */
  public name: string = "";

  /**
   * 道岔当前分支
   * 描述道岔物理尖轨当前指向的分支路径名称（如："333_1"）
   */
  public branch: string = "";

  /**
   * 全部轨道
   */
  public allTracks: string[] = [];

  /**
   * 占用的轨道
   */
  public occupiedTracks: string[] = [];

  /**
   * 道岔逻辑状态
   * 标识道岔区段是否被列车占用（NORMAL / OCCUPIED / FAULTY）
   */
  public state: RailSwitchStateType = RailSwitchStateType.NORMAL;
}