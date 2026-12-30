import type { RailHumpSignalInfo } from "../RailHumpSignal/RailHumpSignalInfo";
import type { RailPedalInfo } from "../RailPedal/RailPedalInfo";
import type { RailRetarderInfo } from "../RailRetarder/RailRetarderInfo";
import type { RailSignalInfo } from "../RailSignal/RailSignalInfo";
import type { RailSwitchInfo } from "../RailSwitch/RailSwitchInfo";
import type { RailTrackInfo } from "../RailTrack/RailTrackInfo";
import type { Shape } from "../../../common/shape/Shape";

/**
 * 铁路地图全局配置
 * 聚合了站场内所有的静态元数据，是系统初始化的核心数据源。
 */
export class RailMapConfig {
  /**
   * 地图图形：路网底图数据
   * 存储 3D 模型或 2D 矢量图的几何形状信息
   */
  public mapShapes: Shape[] = [];

  /**
   * 寻路用的股道信息
   * 由 3D 模型自动导出，包含了拓扑连接关系和长度
   */
  public trackInfos: RailTrackInfo[] = [];

  /**
   * 寻路用的道岔信息
   * 定义了站场内的所有逻辑节点及其分支
   */
  public switchInfos: RailSwitchInfo[] = [];

  /**
   * 关联道岔（联动关系）
   * Key: 主道岔名称, Value: 联动道岔名称列表
   * 例如：双动道岔中，1号动则3号必须同时联动
   */
  public switchBindings: Map<string, string[]> = new Map();

  /**
   * 信号机基础信息
   */
  public signalInfos: RailSignalInfo[] = [];

  /**
   * 驼峰专用信号机信息
   */
  public humpSignalInfos: RailHumpSignalInfo[] = [];

  /**
   * 减速器设备信息
   */
  public retarderInfos: RailRetarderInfo[] = [];

  /**
   * 踏板（计轴传感器）信息
   */
  public pedalInfos: RailPedalInfo[] = [];
}
