import { useEffect, useRef } from "react";
// import dxfData from "./cad.dxf?raw";
import { DxfDrawer } from "../types/DxfDrawer";

/** 创建 DXF 查看页面，提供铺满窗口的画布容器。 */
export function DxfViewerPage() {
  const cadViewerRef = useRef<DxfDrawer>(null);
  const cadViewerContainerRef = useRef<HTMLDivElement>(null);
  const dxfData = "";

  useEffect(
    /** 页面挂载后创建绘图实例并加载示例 DXF。 */
    () => {
      if (!cadViewerContainerRef.current) return;
      const viewer = new DxfDrawer(cadViewerContainerRef.current);
      cadViewerRef.current = viewer;
      void viewer.loadShapeData(dxfData);
      /** 页面卸载时销毁绘图实例并清空引用。 */
      return () => {
        viewer.destroy();
        cadViewerRef.current = null;
      };
    },
    [],
  );

  return (
    <div style={{ width: "100vw", height: "100vh", backgroundColor: "black" }}>
      <div
        ref={cadViewerContainerRef}
        style={{ width: "100%", height: "100%" }}
      ></div>
    </div>
  );
}
