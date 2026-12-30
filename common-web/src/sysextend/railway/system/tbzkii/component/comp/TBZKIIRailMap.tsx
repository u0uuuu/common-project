import { useEffect, useImperativeHandle } from "react";
import { ShapeDrawer } from "../../../../common/shape/ShapeDrawer";
import { ShapeEventType } from "../../../../common/shape/ShapeEventType";
import {
  PointerEvent,
  type IBoundsData,
  type IFourNumber,
  type ITransition,
  type IZoomOptions,
  type IZoomType,
} from "leafer-ui";
import type { ShapeEventCallback } from "../../../../common/shape/ShapeEventCallback";
import { RailMapStyleControl } from "../../RailMap/RailMapStyleControl";
// import { shapeData } from "../../RailMap/RailMapShapeData";
import { RailMapShapeUtils } from "../../RailMap/RailMapShapeUtils";
import { RailTrackMenu } from "../Menu/RailTrackMenu";
import { contextMenu } from "react-contexify";
import { RailMapNameUtils } from "../../../../common/RailMap/RailMapNameUtils";
import { RailRetarderMenu } from "../Menu/RailRetarderMenu";
import { RailSwitchMenu } from "../Menu/RailSwitchMenu";
import { RailSignalMenu } from "../Menu/RailSignalMenu";
import { RailHumpSignalMenu } from "../Menu/RailHumpSignalMenu";
import type { RailTrackState } from "../../RailTrack/RailTrackState";
import type { RailSwitchState } from "../../RailSwitch/RailSwitchState";
import type { RailSignalState } from "../../RailSignal/RailSignalState";
import type { RailHumpSignalState } from "../../RailHumpSignal/RailHumpSignalState";
import type { RailRetarderState } from "../../RailRetarder/RailRetarderState";
import type { RailPedalState } from "../../RailPedal/RailPedalState";
import { useTBZKIIRailMap } from "../../Hook/useTBZKIIRailMap";
import type { Shape } from "../../../../common/shape/Shape";

export interface TBZKIIRailMapFunc {
  zoom: (
    _zoomType: IZoomType,
    _optionsOrPadding?: IZoomOptions | IFourNumber,
    _scroll?: "x" | "y" | boolean,
    _transition?: ITransition,
  ) => IBoundsData | undefined;
}

interface TBZKIIRailMapProps {
  shapeData?: Shape;
  railTrackStates?: RailTrackState[];
  railSwitchStates?: RailSwitchState[];
  railSignalStates?: RailSignalState[];
  railHumpSignalStates?: RailHumpSignalState[];
  railRetarderStates?: RailRetarderState[];
  railPedalStates?: RailPedalState[];
  allowDrag?: boolean;
  allowZoom?: boolean;
  ref?: React.RefObject<TBZKIIRailMapFunc | null>;
}

export function TBZKIIRailMap(props: TBZKIIRailMapProps) {
  const {
    shapeData,
    railTrackStates,
    railSwitchStates,
    railSignalStates,
    railHumpSignalStates,
    railRetarderStates,
    railPedalStates,
    allowDrag = false,
    allowZoom = false,
    ref = null,
  } = props;

  const {
    railMapStyleControlRef,
    shapeDrawerRef,
    mapContainerRef,
    cursor,
    setCursor,
    curElementName,
    setCurElementName,
    mapContainerSize,
  } = useTBZKIIRailMap();

  useEffect(() => {
    if (mapContainerSize) {
      shapeDrawerRef.current?.leafer.zoom(
        "fit",
        [20, 20, 30, 20],
        undefined,
        0.5,
      );
    }
  }, [mapContainerSize, shapeDrawerRef]);

  useEffect(() => {
    // 画板初始化
    shapeDrawerRef.current = new ShapeDrawer(
      mapContainerRef.current as HTMLElement,
    );
    shapeDrawerRef.current.isAllowDrag = allowDrag;
    shapeDrawerRef.current.isAllowZoom = allowZoom;

    // 样式控制器初始化
    railMapStyleControlRef.current = new RailMapStyleControl(
      shapeDrawerRef.current,
    );

    // 绑定事件
    // shapeDrawerRef.current.on(ShapeEventType.MouseDown, shapeEvent);
    // shapeDrawerRef.current.on(ShapeEventType.MouseUp, shapeEvent);
    shapeDrawerRef.current.on(ShapeEventType.MouseEnter, shapeMouseEnterEvent);
    shapeDrawerRef.current.on(ShapeEventType.MouseLeave, shapeMouseLeaveEvent);

    shapeDrawerRef.current.on(ShapeEventType.Tap, shapeTapEvent);
    // shapeDrawerRef.current.on(ShapeEventType.DoubleTap, shapeEvent);
    // shapeDrawerRef.current.on(ShapeEventType.LongPress, shapeEvent);
    shapeDrawerRef.current.on(ShapeEventType.Menu, shapeMenuEvent);

    return () => {
      shapeDrawerRef.current?.destroy();
      shapeDrawerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 监测地图数据
  useEffect(() => {
    if (shapeData) {
      shapeDrawerRef.current?.loadShapeData(shapeData);
    }
  }, [shapeData, shapeDrawerRef]);

  useEffect(() => {
    shapeDrawerRef.current!.isAllowDrag = allowDrag;
    shapeDrawerRef.current!.isAllowZoom = allowZoom;
  }, [allowDrag, allowZoom, shapeDrawerRef]);

  // 鼠标进入事件
  const shapeMouseEnterEvent: ShapeEventCallback = (name?: string) => {
    if (name == null) {
      return;
    }

    if (RailMapShapeUtils.isRailTrackText(name)) {
      // 股道名称文字
      setCursor("pointer");
    } else if (RailMapShapeUtils.isRailRetarder(name)) {
      // 减速器
      setCursor("pointer");
    } else if (RailMapShapeUtils.isRailSwitchText(name)) {
      // 道岔名称文字
      setCursor("pointer");
    } else if (RailMapShapeUtils.isRailSignal(name)) {
      // 信号机
      setCursor("pointer");
    } else if (RailMapShapeUtils.isRailHumpSignal(name)) {
      // 驼峰信号机
      setCursor("pointer");
    } else if (RailMapShapeUtils.isRailHumpSignalSpeedUpButton(name)) {
      // 驼峰信号机加速按钮
      setCursor("pointer");
    } else if (RailMapShapeUtils.isRailHumpSignalSpeedKeepButton(name)) {
      // 驼峰信号机定速按钮
      setCursor("pointer");
    } else if (RailMapShapeUtils.isRailHumpSignalSpeedDownButton(name)) {
      // 驼峰信号机减速按钮
      setCursor("pointer");
    } else if (RailMapShapeUtils.isRailHumpSignalStopButton(name)) {
      // 驼峰信号机停车按钮
      setCursor("pointer");
    } else if (RailMapShapeUtils.isRailHumpSignalBackButton(name)) {
      // 驼峰信号机后退按钮
      setCursor("pointer");
    } else if (RailMapShapeUtils.isRailHumpSignalNoSlippingButton(name)) {
      // 驼峰信号机禁溜按钮
      setCursor("pointer");
    } else if (RailMapShapeUtils.isRailHumpSignalRoundaboutButton(name)) {
      // 驼峰信号机迂回按钮
      setCursor("pointer");
    } else if (RailMapShapeUtils.isRailHumpTextAllowPush(name)) {
      // 驼峰信号机允许推峰文字
      setCursor("pointer");
    }
  };

  // 鼠标离开事件
  const shapeMouseLeaveEvent: ShapeEventCallback = () => {
    setCursor("default");
  };

  // 点击事件
  const shapeTapEvent: ShapeEventCallback = (name?: string) => {
    if (name == null) {
      return;
    }
    const elementName = RailMapNameUtils.getName(name);

    if (RailMapShapeUtils.isRailHumpSignalSpeedUpButton(name)) {
      // 驼峰信号机加速按钮
      console.log("加速", elementName);
    } else if (RailMapShapeUtils.isRailHumpSignalSpeedKeepButton(name)) {
      // 驼峰信号机定速按钮
      console.log("定速", elementName);
    } else if (RailMapShapeUtils.isRailHumpSignalSpeedDownButton(name)) {
      // 驼峰信号机减速按钮
      console.log("减速", elementName);
    } else if (RailMapShapeUtils.isRailHumpSignalStopButton(name)) {
      // 驼峰信号机停车按钮
      console.log("停车", elementName);
    } else if (RailMapShapeUtils.isRailHumpSignalBackButton(name)) {
      // 驼峰信号机后退按钮
      console.log("后退", elementName);
    } else if (RailMapShapeUtils.isRailHumpSignalNoSlippingButton(name)) {
      // 驼峰信号机禁溜按钮
      console.log("禁溜", elementName);
    } else if (RailMapShapeUtils.isRailHumpSignalRoundaboutButton(name)) {
      // 驼峰信号机迂回按钮
      console.log("迂回", elementName);
    } else if (RailMapShapeUtils.isRailHumpTextAllowPush(name)) {
      // 驼峰信号机允许推峰文字
      console.log("允许推峰", elementName);
    }
  };

  // 菜单事件
  const shapeMenuEvent: ShapeEventCallback = (
    name?: string,
    event?: PointerEvent,
  ) => {
    if (name == null) {
      return;
    }
    const elementName = RailMapNameUtils.getName(name);

    if (RailMapShapeUtils.isRailTrackText(name)) {
      // 股道名称文字
      setCurElementName(elementName);
      showContextMenu("RailTrackMenu", event);
    } else if (RailMapShapeUtils.isRailRetarder(name)) {
      // 减速器
      setCurElementName(elementName);
      showContextMenu("RailRetarderMenu", event);
    } else if (RailMapShapeUtils.isRailSwitchText(name)) {
      // 道岔名称文字
      setCurElementName(elementName);
      showContextMenu("RailSwitchMenu", event);
    } else if (RailMapShapeUtils.isRailSignal(name)) {
      // 信号机
      setCurElementName(elementName);
      showContextMenu("RailSignalMenu", event);
    } else if (RailMapShapeUtils.isRailHumpSignal(name)) {
      // 驼峰信号机
      setCurElementName(elementName);
      showContextMenu("RailHumpSignalMenu", event);
    }
  };

  // 显示右键菜单
  const showContextMenu = (menuId: string, event?: PointerEvent) => {
    contextMenu.show({
      id: menuId,
      event: event?.origin as MouseEvent,
    });
  };

  const menuClickEvent = (
    menuId: string,
    action: string,
    elementName: string,
  ) => {
    console.log(menuId, action, elementName);
  };

  // 轨道状态
  useEffect(() => {
    if (railTrackStates) {
      railMapStyleControlRef.current?.track.setStyles(railTrackStates);
    }
  }, [railMapStyleControlRef, railTrackStates]);

  // 道岔状态
  useEffect(() => {
    if (railSwitchStates) {
      railMapStyleControlRef.current?.switch.setStyles(railSwitchStates);
    }
  }, [railMapStyleControlRef, railSwitchStates]);

  // 信号机状态
  useEffect(() => {
    if (railSignalStates) {
      railMapStyleControlRef.current?.signal.setStyles(railSignalStates);
    }
  }, [railMapStyleControlRef, railSignalStates]);

  // 驼峰信号机状态
  useEffect(() => {
    if (railHumpSignalStates) {
      railMapStyleControlRef.current?.humpSignal.setStyles(
        railHumpSignalStates,
      );
    }
  }, [railMapStyleControlRef, railHumpSignalStates]);

  // 减速器状态
  useEffect(() => {
    if (railRetarderStates) {
      railMapStyleControlRef.current?.retarder.setStyles(railRetarderStates);
    }
  }, [railMapStyleControlRef, railRetarderStates]);

  // 踏板状态
  useEffect(() => {
    if (railPedalStates) {
      railMapStyleControlRef.current?.pedal.setStyles(railPedalStates);
    }
  }, [railMapStyleControlRef, railPedalStates]);

  // 暴露方法
  useImperativeHandle(ref, () => ({
    zoom: (
      _zoomType: IZoomType,
      _optionsOrPadding?: IZoomOptions | IFourNumber,
      _scroll?: "x" | "y" | boolean,
      _transition?: ITransition,
    ) => {
      return shapeDrawerRef.current?.leafer.zoom(
        _zoomType,
        _optionsOrPadding,
        _scroll,
        _transition,
      );
    },
  }));

  return (
    <div
      ref={mapContainerRef}
      style={{
        backgroundColor: "black",
        cursor: cursor,
        width: "100%",
        height: "100%",
      }}
    >
      {/* 右键菜单 */}
      <div>
        <RailTrackMenu
          curName={curElementName}
          onSelect={(menuId: string, action: string) => {
            menuClickEvent(menuId, action, curElementName);
          }}
        />

        <RailRetarderMenu
          curName={curElementName}
          onSelect={(menuId: string, action: string) => {
            menuClickEvent(menuId, action, curElementName);
          }}
        />

        <RailSwitchMenu
          curName={curElementName}
          onSelect={(menuId: string, action: string) => {
            menuClickEvent(menuId, action, curElementName);
          }}
        />

        <RailSignalMenu
          curName={curElementName}
          onSelect={(menuId: string, action: string) => {
            menuClickEvent(menuId, action, curElementName);
          }}
        />

        <RailHumpSignalMenu
          curName={curElementName}
          onSelect={(menuId: string, action: string) => {
            menuClickEvent(menuId, action, curElementName);
          }}
        />
      </div>
    </div>
  );
}
