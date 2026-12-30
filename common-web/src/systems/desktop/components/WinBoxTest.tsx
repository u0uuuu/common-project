import { WinBox } from "./WinBox";
import "./winBox.css";

export function WinBoxTest() {
  return (
    <>
      <div style={{ height: "100vh", width: "100vw" }}>
        <WinBox width={900} height={600} x={30} y={30} title="标题栏">
          <div>
            <h1>Hello, WinBox!</h1>
          </div>
        </WinBox>
      </div>
    </>
  );
}
