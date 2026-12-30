/**
 * 铁路减速器状态类型
 */
export enum RailRetarderStateType {
  BRAKING = "Braking",   // 制动状态（施加制动 / 闭合状态）
  RELEASED = "Released", // 缓解状态（释放 / 开启状态）
  LOCKED = "Locked"      // 锁定状态（锁闭 / 锁定制动）
}