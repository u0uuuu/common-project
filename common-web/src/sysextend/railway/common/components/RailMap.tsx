import { useCallback, useEffect } from "react";
import { useRailMap } from "../hook/useRailMap";
import { ShapeDrawer } from "../shape/ShapeDrawer";
import { useTitle } from "ahooks";
import type { Shape } from "../shape/Shape";

interface RailMapProps {
  shapeData?: Shape;
  allowDrag?: boolean;
  allowZoom?: boolean;
}

export function RailMap(props: RailMapProps) {
  const { shapeData, allowDrag = false, allowZoom = false } = props;

  useTitle("地图预览");

  const {
    mapContainerRef,
    toggleFullscreen,
    shapeDrawerRef,
    mapContainerSize,
    hammerRef,
  } = useRailMap();

  const resetMapPosition = useCallback(() => {
    shapeDrawerRef.current?.leafer.zoom(
      "fit",
      [20, 20, 30, 20],
      undefined,
      0.5,
    );
  }, [shapeDrawerRef]);

  useEffect(() => {
    if (mapContainerSize) {
      resetMapPosition();
    }
  }, [mapContainerSize, resetMapPosition]);

  useEffect(() => {
    // 画板初始化
    shapeDrawerRef.current = new ShapeDrawer(
      mapContainerRef.current as HTMLElement,
    );
    shapeDrawerRef.current.isAllowDrag = allowDrag;
    shapeDrawerRef.current.isAllowZoom = allowZoom;

    hammerRef.current = new Hammer(shapeDrawerRef.current.shapeCanvas, {
      inputClass: Hammer.TouchInput,
    });

    // 双击事件
    hammerRef.current.on("doubletap", (event) => {
      event.preventDefault();
      toggleFullscreen();
    });
    mapContainerRef.current?.addEventListener("dblclick", () => {
      toggleFullscreen();
    });

    // 右键事件
    mapContainerRef.current?.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      resetMapPosition();
    });

    return () => {
      shapeDrawerRef.current?.destroy();
      shapeDrawerRef.current = null;
      hammerRef.current?.destroy();
      hammerRef.current = null;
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

  return (
    <>
      <div
        ref={mapContainerRef}
        style={{
          backgroundColor: "black",
          width: "100%",
          height: "100%",
        }}
      ></div>
    </>
  );
}
