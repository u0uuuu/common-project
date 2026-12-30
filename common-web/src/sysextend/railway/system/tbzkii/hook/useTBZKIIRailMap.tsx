import { useRef, useState } from "react";
import type { RailMapStyleControl } from "../RailMap/RailMapStyleControl";
import type { ShapeDrawer } from "../../../common/shape/ShapeDrawer";
import { useFullscreen, useSize } from "ahooks";

export const useTBZKIIRailMap = () => {
  const railMapStyleControlRef = useRef<RailMapStyleControl>(null);
  const shapeDrawerRef = useRef<ShapeDrawer>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [, { toggleFullscreen }] = useFullscreen(mapContainerRef);
  const [cursor, setCursor] = useState<string>("default");
  const [curElementName, setCurElementName] = useState<string>("");
  const mapContainerSize = useSize(mapContainerRef);

  return {
    railMapStyleControlRef,
    shapeDrawerRef,
    mapContainerRef,
    toggleFullscreen,
    cursor,
    setCursor,
    curElementName,
    setCurElementName,
    mapContainerSize,
  };
};
