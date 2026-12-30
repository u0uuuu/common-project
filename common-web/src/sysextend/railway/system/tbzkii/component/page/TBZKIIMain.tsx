import { useFavicon } from "ahooks";
import { useTBZKIIMain } from "../../Hook/useTBZKIIMain";
import { TBZKIIRailMap } from "../Comp/TBZKIIRailMap";
import { TBZKIIWindow } from "../Comp/TBZKIIWindow";
import { Button, Checkbox, Select } from "antd";
import BuildingHomeSvg from "../../../../icon/building-home-16.svg";
import { shapeData } from "../../RailMap/RailMapShapeData";
import { MenuInit } from "../Menu/MenuInit";
import "@react95/core/themes/win95.css";

export function TBZKIIMain() {
  useFavicon(BuildingHomeSvg);

  const {
    railTrackStates,
    railSwitchStates,
    railSignalStates,
    railHumpSignalStates,
    railRetarderStates,
    railPedalStates,
    railMapSocket,
    title,
    modelSpeed,
    controlMap,
    setControlMap,
    railMapRef,
  } = useTBZKIIMain(
    "ws://192.168.1.64:5555",
    "站场图 | TBZKII型驼峰系统 —— XXX站下行",
    "1",
    true,
  );

  MenuInit();

  return (
    <div>
      <TBZKIIWindow
        isSocketConnected={railMapSocket.readyState == 1}
        title={title}
        extraArea={
          <>
            {/* 模型速度 */}
            <span
              style={{
                padding: "0px 10px 0px 30px",
                fontSize: "16px",
                fontFamily: "sans-serif",
              }}
            >
              运行速度:
            </span>

            <Select
              style={{
                width: "100px",
                flexShrink: 0,
                zIndex: "999",
              }}
              onChange={(value) => {
                console.log(value);
              }}
              options={[
                { value: "0.1", label: "0.1 倍速" },
                { value: "0.2", label: "0.2 倍速" },
                { value: "0.3", label: "0.3 倍速" },
                { value: "0.4", label: "0.4 倍速" },
                { value: "0.5", label: "0.5 倍速" },
                { value: "0.6", label: "0.6 倍速" },
                { value: "0.7", label: "0.7 倍速" },
                { value: "0.8", label: "0.8 倍速" },
                { value: "0.9", label: "0.9 倍速" },
                { value: "1.0", label: "1 倍速" },
                { value: "2.0", label: "2 倍速" },
                { value: "3.0", label: "3 倍速" },
                { value: "5.0", label: "5 倍速" },
                { value: "10.0", label: "10 倍速" },
              ]}
              value={modelSpeed}
            />

            {/* 调节底图 */}
            <Checkbox
              style={{ marginLeft: "20px", fontSize: "16px" }}
              checked={controlMap}
              onChange={(e) => {
                const value = e.target.checked;
                setControlMap(value);
                console.log(value);
              }}
            >
              调节底图
            </Checkbox>

            <Button
              type="primary"
              style={{ marginLeft: "10px", fontSize: "15px" }}
              onClick={() => {
                console.log("保存");
              }}
            >
              保存
            </Button>

            <Button
              type="primary"
              danger
              style={{ marginLeft: "10px", fontSize: "15px" }}
              onClick={() => {
                railMapRef.current?.zoom(
                  "fit",
                  [20, 20, 30, 20],
                  undefined,
                  0.5,
                );
              }}
            >
              恢复
            </Button>

            {/* 刷新页面 */}
            <Button
              style={{ marginLeft: "20px", fontSize: "15px" }}
              onClick={() => {
                window.location.reload();
              }}
            >
              刷新页面
            </Button>
          </>
        }
      >
        <TBZKIIRailMap
          ref={railMapRef}
          shapeData={shapeData}
          railTrackStates={railTrackStates}
          railSwitchStates={railSwitchStates}
          railSignalStates={railSignalStates}
          railHumpSignalStates={railHumpSignalStates}
          railRetarderStates={railRetarderStates}
          railPedalStates={railPedalStates}
          allowDrag={controlMap}
          allowZoom={controlMap}
        />
      </TBZKIIWindow>
    </div>
  );
}
