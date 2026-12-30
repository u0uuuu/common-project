import { useCallback, useEffect } from "react";
import type { XmlShape } from "../xmlshape/XmlShape";
import { XmlShapeDrawer } from "../xmlshape/XmlShapeDrawer";
import X2JS from "x2js";
import { ShapeEventType } from "../shape/ShapeEventType";
import type { UI, PointerEvent } from "leafer-ui";
import { useXmlRailMap } from "../hook/useXmlRailMap";
import type { XmlLine } from "../xmlshape/XmlLine";
import type { XmlArc } from "../xmlshape/XmlArc";
import { useTitle } from "ahooks";

interface XmlRailMapProps {
  xmlShapeData?: string;
  allowDrag?: boolean;
  allowZoom?: boolean;
}

export function XmlRailMap(props: XmlRailMapProps) {
  const { xmlShapeData, allowDrag = true, allowZoom = true } = props;

  useTitle("Xml地图预览");

  const {
    mapContainerRef,
    toggleFullscreen,
    xmlShapeDrawerRef,
    x2jsRef,
    mapContainerSize,
    hammerRef,
  } = useXmlRailMap();

  const resetMapPosition = useCallback(() => {
    xmlShapeDrawerRef.current?.leafer.zoom(
      "fit",
      [20, 20, 30, 20],
      undefined,
      0.5,
    );
  }, [xmlShapeDrawerRef]);

  useEffect(() => {
    if (mapContainerSize) {
      resetMapPosition();
    }
  }, [mapContainerSize, resetMapPosition]);

  useEffect(() => {
    xmlShapeDrawerRef.current = new XmlShapeDrawer(
      mapContainerRef.current as HTMLElement,
    );
    x2jsRef.current = new X2JS();

    hammerRef.current = new Hammer(xmlShapeDrawerRef.current.shapeCanvas, {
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

    xmlShapeDrawerRef.current.on(
      ShapeEventType.MouseEnter,
      (
        _name?: string,
        _event?: PointerEvent,
        _xmlShapeDrawer?: XmlShapeDrawer,
        _eventType?: ShapeEventType,
        _ui?: UI,
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        _xmlObject?: XmlLine | XmlArc,
      ) => {
        // console.log(name);
        _ui!.stroke = "red";
      },
    );

    xmlShapeDrawerRef.current.on(
      ShapeEventType.MouseLeave,
      (
        _name?: string,
        _event?: PointerEvent,
        _xmlShapeDrawer?: XmlShapeDrawer,
        _eventType?: ShapeEventType,
        _ui?: UI,
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        _xmlObject?: XmlLine | XmlArc,
      ) => {
        // console.log(name);
        _ui!.stroke = "yellow";
      },
    );

    return () => {
      xmlShapeDrawerRef.current?.destroy();
      xmlShapeDrawerRef.current = null;
      hammerRef.current?.destroy();
      hammerRef.current = null;
      x2jsRef.current = null;
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 监测地图数据
  useEffect(() => {
    if (xmlShapeData) {
      const jsonObj: XmlShape = x2jsRef.current!.xml2js(xmlShapeData.trim());
      xmlShapeDrawerRef.current?.loadShapeData(jsonObj);
    }
  }, [xmlShapeData, x2jsRef, xmlShapeDrawerRef]);

  useEffect(() => {
    xmlShapeDrawerRef.current!.isAllowDrag = allowDrag;
    xmlShapeDrawerRef.current!.isAllowZoom = allowZoom;
  }, [allowDrag, allowZoom, xmlShapeDrawerRef]);

  return (
    <>
      <div
        ref={mapContainerRef}
        style={{ width: "100%", height: "100%", backgroundColor: "black" }}
      ></div>
    </>
  );
}
