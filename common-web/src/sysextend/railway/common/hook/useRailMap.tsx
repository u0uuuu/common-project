import { useRef } from "react";
import { useFullscreen, useSize } from "ahooks";
import type { ShapeDrawer } from "../shape/ShapeDrawer";

export const useRailMap = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [, { toggleFullscreen }] = useFullscreen(mapContainerRef);

  const shapeDrawerRef = useRef<ShapeDrawer>(null);
  const mapContainerSize = useSize(mapContainerRef);

  const hammerRef = useRef<HammerManager>(null);

  // 返回组件需要的数据和方法
  return {
    mapContainerRef,
    toggleFullscreen,
    shapeDrawerRef,
    mapContainerSize,
    hammerRef,
  };
};
