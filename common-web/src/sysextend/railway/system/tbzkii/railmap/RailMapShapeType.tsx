export enum RailMapShapeType {
  None = "None",

  RailTrack = "RailTrack2D", // 股道
  RailTrackText = "RailTrackText2D", // "RailTrackNameText2D", // 股道名称文字
  RailTrackTextBg = "RailTrackTextBg2D", // 股道名称文字背景
  RailTrackCarCountText = "RailTrackHoldCarText2D", // 股道容车数文字
  RailTrackCarCountTextBg = "RailTrackHoldCarTextBackground2D", // 股道容车数文字背景
  
  RailSwitch = "RailSwitch2D", // 道岔
  RailSwitchText = "RailSwitchText", //"RailSwitchNameText2D", // 道岔名称文字
  RailSwitchTextBg = "RailSwitchTextBg2D", // 道岔名称文字背景

  RailPoint = "RailPoint2D", // 轨道点
  RailPointText = "RailPointNameText2D", // 轨道点名称文字
  RailPointTextBg = "RailPointNameTextBackground2D", // 轨道点名称文字背景

  RailSignal = "SignalLight2D", // 信号机
  RailSignalText = "SignalLightNameText2D", // 信号机名称文字
  RailSignalTextBg = "SignalLightNameTextBackground2D", // 信号机名称文字背景
  RailSignalGroup = "SignalLightGroup2D", // 信号机组

  RailHumpSignal = "HumpSignalLight2D", // 驼峰信号机
  RailHumpSignalText = "HumpSignalLightNameText2D", // 驼峰信号机名称文字
  RailHumpSignalGroup = "HumpSignalLightGroup2D", //驼峰信号机组

  RailRetarder = "RailRetarder2D", // 减速器
  RailRetarderText = "RailRetarderNameText2D", // 减速器名称文字
  RailRetarderTextBg = "RailRetarderNameTextBackground2D", // 减速器名称文字背景
  RailRetarderSpeedText = "RetarderSpeedText", //减速器速度
  RailRetarderAxleText = "RetarderAxleCount", // 减速器计轴

  TestWeightText = "TestWeightText", //测重文本

  HumpTextAllowPush = "HumpTextAllowPush", //允许推峰文字
  HumpTextAllowPushBg = "HumpTextAllowPushBg", //允许推峰文字背景
  HumpTextPushCloseLight = "HumpTextPushCloseLight", //推送锁闭灯
  HumpTextRouteCloseLight = "HumpTextRouteCloseLight", //进路锁闭灯
  ZhaoChaLight = "ZhaoChaLight", //照查灯
  PushTrackBg = "PushTrackBg", //推峰股道背景

  ManualSpeedText = "ManualSpeedText", //手动速度文本
  ManualSpeedRect = "ManualSpeedRect", //手动速度背景矩形框

  HumpBtnSpeedUp = "HumpBtnSpeedUp", // 加速按钮
  HumpBtnSpeedKeep = "HumpBtnSpeedKeep", // 定速按钮
  HumpBtnSpeedDown = "HumpBtnSpeedDown", // 减速按钮
  HumpBtnStop = "HumpBtnStop", // 停车按钮
  HumpBtnBack = "HumpBtnBack", // 后退按钮
  HumpBtnNoSlipping = "HumpBtnNoSlipping", // 禁溜按钮
  HumpBtnRoundabout = "HumpBtnRoundabout", // 迂回按钮
}
