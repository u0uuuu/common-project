/**
 * 铁路车厢材质信息
 */
export class RailCarMaterialInfo {
  /**
   * 材质名称（对应 3D 模型中的材质节点名）
   */
  public name: string = "";

  /**
   * 透明度分量 (0-255)
   * Java 中 -1 通常代表未设置或默认值
   */
  public colorA: number = -1;

  /**
   * 红色分量 (0-255)
   */
  public colorR: number = -1;

  /**
   * 绿色分量 (0-255)
   */
  public colorG: number = -1;

  /**
   * 蓝色分量 (0-255)
   */
  public colorB: number = -1;

  /**
   * 描述
   */
  public description: string = "";

}