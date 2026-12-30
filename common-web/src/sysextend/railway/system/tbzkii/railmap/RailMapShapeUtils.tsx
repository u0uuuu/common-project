import { RailMapNameUtils } from "../../../common/RailMap/RailMapNameUtils";
import { RailMapShapeType } from "./RailMapShapeType";

export class RailMapShapeUtils {
  // 股道名称文字
  public static isRailTrackText(shapeName: string) {
    if (
      RailMapNameUtils.isElementType(shapeName, RailMapShapeType.RailTrackText)
    ) {
      return true;
    }
    if (
      RailMapNameUtils.isElementType(
        shapeName,
        RailMapShapeType.RailTrackTextBg,
      )
    ) {
      return true;
    }
    return false;
  }

  // 减速器
  public static isRailRetarder(shapeName: string) {
    if (
      RailMapNameUtils.isElementType(shapeName, RailMapShapeType.RailRetarder)
    ) {
      return true;
    }
    return false;
  }

  // 道岔名称文字
  public static isRailSwitchText(shapeName: string) {
    if (
      RailMapNameUtils.isElementType(shapeName, RailMapShapeType.RailSwitchText)
    ) {
      return true;
    }
    if (
      RailMapNameUtils.isElementType(
        shapeName,
        RailMapShapeType.RailSwitchTextBg,
      )
    ) {
      return true;
    }
    return false;
  }

  // 信号机
  public static isRailSignal(shapeName: string) {
    if (
      RailMapNameUtils.isElementType(
        shapeName,
        RailMapShapeType.RailSignalGroup,
      )
    ) {
      return true;
    }
    return false;
  }

  // 驼峰信号机
  public static isRailHumpSignal(shapeName: string) {
    if (
      RailMapNameUtils.isElementType(
        shapeName,
        RailMapShapeType.RailHumpSignalGroup,
      )
    ) {
      return true;
    }
    return false;
  }

  // 驼峰信号机加速按钮
  public static isRailHumpSignalSpeedUpButton(shapeName: string) {
    if (
      RailMapNameUtils.isElementType(shapeName, RailMapShapeType.HumpBtnSpeedUp)
    ) {
      return true;
    }
    return false;
  }

  // 驼峰信号机定速按钮
  public static isRailHumpSignalSpeedKeepButton(shapeName: string) {
    if (
      RailMapNameUtils.isElementType(
        shapeName,
        RailMapShapeType.HumpBtnSpeedKeep,
      )
    ) {
      return true;
    }
    return false;
  }

  // 驼峰信号机减速按钮
  public static isRailHumpSignalSpeedDownButton(shapeName: string) {
    if (
      RailMapNameUtils.isElementType(
        shapeName,
        RailMapShapeType.HumpBtnSpeedDown,
      )
    ) {
      return true;
    }
    return false;
  }

  // 驼峰信号机停车按钮
  public static isRailHumpSignalStopButton(shapeName: string) {
    if (
      RailMapNameUtils.isElementType(shapeName, RailMapShapeType.HumpBtnStop)
    ) {
      return true;
    }
    return false;
  }

  // 驼峰信号机后退按钮
  public static isRailHumpSignalBackButton(shapeName: string) {
    if (
      RailMapNameUtils.isElementType(shapeName, RailMapShapeType.HumpBtnBack)
    ) {
      return true;
    }
    return false;
  }

  // 驼峰信号机禁溜按钮
  public static isRailHumpSignalNoSlippingButton(shapeName: string) {
    if (
      RailMapNameUtils.isElementType(
        shapeName,
        RailMapShapeType.HumpBtnNoSlipping,
      )
    ) {
      return true;
    }
    return false;
  }

  // 驼峰信号机迂回按钮
  public static isRailHumpSignalRoundaboutButton(shapeName: string) {
    if (
      RailMapNameUtils.isElementType(
        shapeName,
        RailMapShapeType.HumpBtnRoundabout,
      )
    ) {
      return true;
    }
    return false;
  }

  // 驼峰信号机允许推峰文字
  public static isRailHumpTextAllowPush(shapeName: string) {
    if (
      RailMapNameUtils.isElementType(
        shapeName,
        RailMapShapeType.HumpTextAllowPush,
      )
    ) {
      return true;
    }
    if (
      RailMapNameUtils.isElementType(
        shapeName,
        RailMapShapeType.HumpTextAllowPushBg,
      )
    ) {
      return true;
    }
    return false;
  }
}
