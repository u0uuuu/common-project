/**
 * 铁路道岔分支信息
 * 描述道岔在特定位置下连接的具体轨道关系
 */
export class RailSwitchBranchInfo {
  /**
   * 道岔分支名称
   * 例如："333_1"（通常由道岔号+分支索引组成）
   */
  public name: string = "";

  /**
   * 入向轨道名称
   * 连接道岔尖轨端的轨道编号
   */
  public inTrack: string = "";

  /**
   * 出向轨道名称
   * 根据道岔位置（定位/反位）指向的下游轨道编号
   */
  public outTrack: string = "";

  /**
   * 控制编码
   * 用于硬件通信、PLC 控制或联锁系统协议映射
   */
  public code: string = "";

  /**
   * 获取对应的道岔名称
   * 对应 Java 的 getSwitchName() 方法。
   * 通常通过解析 name 字段或从父级容器获取。
   */
  public get switchName(): string {
    // 逻辑示例：如果 name 是 "333_1"，则提取出 "333"
    if (this.name && this.name.includes('_')) {
      return this.name.split('_')[0];
    }
    return "";
  }
}