import { useState } from "react";
import { CadViewer } from "./CadViewer";

export default function CadViewerPage() {
  const [file, setFile] = useState<File | null>(null);

  return (
    <>
      <input
        type="file"
        accept=".dxf"
        style={{ position: "absolute", top: "0", left: "0", zIndex: "1000" }}
        onChange={(event) => {
          setFile(event.target.files?.[0] ?? null);
        }}
      />

      <CadViewer
        file={file}
        wasmUrl="/wasm2/cadcraft_viewer.js"
        fontUrl="/fonts/simsun.ttc"
        style={{ width: "100vw", height: "100vh" }}
        onLoad={({ name, entities }) => {
          console.log("加载成功", name, entities);
        }}
        onError={(error) => {
          console.error("加载失败", error.message);
        }}
      />
    </>
  );
}
