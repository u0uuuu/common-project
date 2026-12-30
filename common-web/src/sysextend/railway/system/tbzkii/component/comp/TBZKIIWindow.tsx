import { useState } from "react";
import { useFullscreen, useTitle } from "ahooks";
import "@leafer-in/find"; // 导入查找元素插件 //
import { contextMenu } from "react-contexify";
import { Frame } from "@react95/core";
import { TitleBar } from "@react95/core";
import { WeatherMenu } from "../Menu/WeatherMenu";
import BuildingHome from "../../../../icon/BuildingHome";
import useCurrentTime from "../../Hook/useCurrentTime";

interface TBZKIIWindowProps {
  isSocketConnected?: boolean;
  children?: React.ReactNode;
  title?: string;
  extraArea?: React.ReactNode;
}

export function TBZKIIWindow(props: TBZKIIWindowProps) {
  const {
    children,
    isSocketConnected = false,
    title = "RailMapWindow",
    extraArea = null,
  } = props;
  const [isFullscreen, { toggleFullscreen }] = useFullscreen(document.body);

  const [weather] = useState({ rain: false, wind: true });
  const currentTime = useCurrentTime();

  useTitle(title);

  return (
    <>
      <div
        style={{
          width: "100vw",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        {/* 右键菜单 */}

        <WeatherMenu
          onSelect={(menuId: string, action: string) => {
            console.log(menuId, action);
          }}
        />

        {/* 标题栏 */}
        <div style={{ fontFamily: "宋体", fontSize: "14px" }}>
          <TitleBar
            style={{ padding: "2px" }}
            active
            icon={<BuildingHome />}
            title={title}
            width="100%"
          >
            <TitleBar.OptionsBox
              style={{ paddingRight: "8px", paddingTop: "3px" }}
            >
              <TitleBar.Minimize />
              {isFullscreen == true && (
                <TitleBar.Restore
                  onClick={() => {
                    toggleFullscreen();
                  }}
                />
              )}
              {isFullscreen == false && (
                <TitleBar.Maximize
                  onClick={() => {
                    toggleFullscreen();
                  }}
                />
              )}
              <TitleBar.Close />
            </TitleBar.OptionsBox>
          </TitleBar>
        </div>

        {/* 状态栏 */}
        <div
          style={{
            boxShadow: "0 1px 0 0 #e6e6e6",
            borderBottomStyle: "solid",
            borderWidth: "1px",
            borderBottomColor: "#868a8e",
            padding: "6px",
            backgroundColor: "#c3c7cb",
            userSelect: "none",
            display: "flex",
            alignItems: "center",
            fontFamily: "宋体",
            fontSize: "13px",
            whiteSpace: "nowrap",
            overflow: "auto",
            height: "33px",
            flexShrink: 0,
          }}
        >
          <span>显示</span>

          {/* 进路 */}
          <Frame
            style={{
              marginLeft: "6px",
              padding: "3px",
              display: "flex",
              alignItems: "center",
            }}
            h="20px"
            bgColor="$material"
            boxShadow="$in"
          >
            <span>进路</span>
            <span
              style={{
                marginLeft: "6px",
                padding: "2px 5px",
                border: "solid 1px black",
                backgroundColor: "yellowgreen",
              }}
            >
              A
            </span>
            <span
              style={{
                marginLeft: "6px",
                padding: "2px 5px",
                border: "solid 0px black",
                backgroundColor: "yellowgreen",
              }}
            >
              b
            </span>
          </Frame>

          {/* 速度 */}
          <Frame
            style={{
              marginLeft: "6px",
              padding: "3px",
              display: "flex",
              alignItems: "center",
            }}
            h="20px"
            bgColor="$material"
            boxShadow="$in"
          >
            <span>速度</span>
            <span
              style={{
                marginLeft: "6px",
                padding: "2px 5px",
                border: "solid 1px black",
                backgroundColor: "yellowgreen",
              }}
            >
              A
            </span>
            <span
              style={{
                marginLeft: "6px",
                padding: "2px 5px",
                border: "solid 0px black",
                backgroundColor: "yellowgreen",
              }}
            >
              b
            </span>
          </Frame>

          {/* 时间 */}
          <Frame
            style={{
              marginLeft: "6px",
              padding: "3px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "190px",
            }}
            h="20px"
            bgColor="$material"
            boxShadow="$in"
          >
            <span style={{ padding: "2px 20px" }}>{currentTime}</span>
          </Frame>

          {/* 空白 */}
          <Frame
            style={{
              marginLeft: "6px",
              padding: "3px",
              display: "flex",
              alignItems: "center",
            }}
            h="20px"
            bgColor="$material"
            boxShadow="$in"
          >
            <span style={{ width: "80px" }}></span>
          </Frame>

          {/* 空白 */}
          <Frame
            style={{
              marginLeft: "6px",
              padding: "3px",
              display: "flex",
              alignItems: "center",
            }}
            h="20px"
            bgColor="$material"
            boxShadow="$in"
          >
            <span style={{ width: "80px" }}></span>
          </Frame>

          {/* 天气修正 */}
          <Frame
            style={{
              marginLeft: "6px",
              padding: "3px",
              display: "flex",
              alignItems: "center",
            }}
            h="20px"
            bgColor="$material"
            boxShadow="$in"
            onContextMenu={(
              e: React.MouseEvent<HTMLDivElement, MouseEvent>,
            ) => {
              contextMenu.show({
                id: "WeatherMenu",
                event: e,
              });
            }}
          >
            <span
              style={{
                marginLeft: "3px",
                fontSize: "15px",
              }}
            >
              天气修正:
            </span>

            <span
              style={{
                // marginLeft: "6px",
                padding: "2px 5px",
                backgroundColor: weather.rain ? "yellowgreen" : "gray",
                fontSize: "15px",
              }}
            >
              雨
            </span>

            <span
              style={{
                // marginLeft: "6px",
                padding: "2px 5px",
                backgroundColor: weather.wind ? "yellowgreen" : "gray",
                fontSize: "15px",
              }}
            >
              风
            </span>
          </Frame>

          {/* CIPS */}
          <Frame
            style={{
              marginLeft: "6px",
              padding: "3px",
              display: "flex",
              alignItems: "center",
            }}
            h="20px"
            bgColor="$material"
            boxShadow="$in"
          >
            <span style={{ marginLeft: "5px" }}>CIPS</span>
            <span
              style={{
                marginLeft: "3px",
                // padding: "2px 5px",
                border: "solid 0px black",
                backgroundColor: "yellowgreen",
                fontSize: "15px",
              }}
            >
              接口1
            </span>
            <span
              style={{
                marginLeft: "3px",
                // padding: "2px 5px",
                border: "solid 0px black",
                backgroundColor: "yellowgreen",
                fontSize: "15px",
              }}
            >
              接口2
            </span>
          </Frame>

          {/* 模型连接状态 */}
          <Frame
            style={{
              marginLeft: "6px",
              padding: "3px",
              display: "flex",
              alignItems: "center",
            }}
            h="20px"
            bgColor="$material"
            boxShadow="$in"
          >
            <span
              style={{
                padding: "2px 2px",
                border: "solid 0px black",
                backgroundColor: isSocketConnected ? "yellowgreen" : "red",
                fontSize: "15px",
              }}
            >
              {isSocketConnected ? "连接已建立" : "连接已关闭"}
            </span>
          </Frame>

          {extraArea}

          {/* 系统ID */}
          <span
            style={{
              marginLeft: "20px",
              fontSize: "15px",
              fontFamily: "sans-serif",
            }}
          >
            {/* {getModelText()} */}
          </span>
        </div>

        {/* 站场图区域 */}
        <div id="railMapId" style={{ flex: 1, backgroundColor: "black" }}>
          {children}
        </div>
      </div>
    </>
  );
}
