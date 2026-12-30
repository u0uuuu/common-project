import { RailCarMaterialInfo } from './RailCarMaterialInfo';

/**
 * 铁路车厢三维模型配置信息
 * 存储从配置文件中读取的静态信息，用于初始化 3D 场景中的车辆模型。
 */
export class RailCar3dInfo {
  /**
   * 车厢类型唯一标识
   * 通常对应后端定义的枚举值或 ID（如：1 代表油罐车，2 代表平车）
   */
  public type: number = 0;

  /**
   * 模型文件名
   * 对应 Resource/Train/Model/ 下的资源文件，如 "tank_car.glb"
   */
  public fileName: string = "";

  /**
   * 车厢的标准名称
   * 用于代码内部逻辑识别
   */
  public name: string = "";

  /**
   * 车厢别名
   * 可用于 UI 界面上的友好名称显示
   */
  public alias: string = "";

  /**
   * 车厢原始物理长度（单位：米）
   * 默认值为 14 米，在逻辑计算（如计轴、避让）中作为基准
   */
  public length: number = 14;

  /**
   * 三维坐标系轴向顺序
   * 默认为 "YZX"，用于修正不同建模软件导出的模型朝向问题
   */
  public axis: string = "YZX";

  /**
   * 3D 渲染缩放比例
   * 默认为 1，用于微调模型在场景中的视觉大小
   */
  public scale: number = 1;

  /**
   * 车厢的详细功能描述或备注
   */
  public description: string = "";

  /**
   * 材质颜色信息列表
   * 存储该车厢模型中各个材质节点的 RGBA 颜色配置
   */
  public materials: RailCarMaterialInfo[] = [];
}