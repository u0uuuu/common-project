import {
  utils,
  Viewer,
  events as ViewerEvents,
} from "@photo-sphere-viewer/core";

import { events as MarkersEvents } from "@photo-sphere-viewer/markers-plugin";

import { useEffect, useRef, useState } from "react";
import { useTitle } from "ahooks";
import {
  MarkersPlugin,
  type MarkerConfig,
} from "@photo-sphere-viewer/markers-plugin";
import { createRoot } from "react-dom/client";
import { Button, InputNumber, Popover, Progress, Space } from "antd";
import { flushSync } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { EquirectangularVideoAdapter } from "@photo-sphere-viewer/equirectangular-video-adapter";
import { ResolutionPlugin } from "@photo-sphere-viewer/resolution-plugin";
import { SettingsPlugin } from "@photo-sphere-viewer/settings-plugin";
import { VideoPlugin } from "@photo-sphere-viewer/video-plugin";
import { AutorotatePlugin } from "@photo-sphere-viewer/autorotate-plugin";
import { GyroscopePlugin } from "@photo-sphere-viewer/gyroscope-plugin";
import { RippleRingMarker } from "./RippleRingMarker";

import "@photo-sphere-viewer/core/index.css";
import "@photo-sphere-viewer/markers-plugin/index.css";
import "@photo-sphere-viewer/settings-plugin/index.css";
import "@photo-sphere-viewer/video-plugin/index.css";

/**
 * 渲染 React 组件并返回 DOM 容器
 */
// eslint-disable-next-line react-refresh/only-export-components, @typescript-eslint/no-explicit-any
export function renderComponentToDOM<C extends React.ComponentType<any>>(
  Component: C,
  props: React.ComponentProps<C>,
): HTMLDivElement {
  const container = document.createElement("div");
  const root = createRoot(container);

  flushSync(() => {
    root.render(<Component {...props} />);
  });

  return container;
}

export function MarkerElement({
  title,
  content,
}: {
  title: string;
  content: string;
}) {
  return (
    <Popover content={content} arrow={false} title="标题">
      <Button
        type="primary"
        // style={{ width: "100%", height: "100%" }}
        onClick={() => {
          console.log("click");
        }}
      >
        {title}
      </Button>
    </Popover>
  );
}

export function VideoElement({
  url,
  width,
  height,
}: {
  url: string;
  width: number;
  height: number;
}) {
  return (
    <>
      <video controls width={width} height={height}>
        <source src={url} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </>
  );
}

function Map1() {
  useTitle("全景地图");

  const viewerContainerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const [dataUrl, setDataUrl] = useState("");

  const imagePositionsRef = useRef<
    {
      pitch: number;
      yaw: number;
    }[]
  >([]);
  const posCntRef = useRef(0);
  const curPosRef = useRef(1);

  const [position, setPosition] = useState<{
    pitch: number;
    yaw: number;
  }>({
    pitch: 0,
    yaw: 0,
  });

  const viewerRef = useRef<Viewer | null>(null);
  const markerPluginRef = useRef<MarkersPlugin | null>(null);
  const resolutionPluginRef = useRef<ResolutionPlugin | null>(null);
  const gyroscopePluginRef = useRef<GyroscopePlugin | null>(null);

  const [zoomLevel, setZoomLevel] = useState(0);

  useEffect(() => {
    if (!viewerContainerRef.current) return;
    if (viewerRef.current) return;

    console.log("初始化");

    const tmpViewer = new Viewer({
      adapter: EquirectangularVideoAdapter.withConfig({
        muted: true,
      }),
      container: viewerContainerRef.current as HTMLElement,
      defaultPitch: 0.0,
      defaultYaw: 5.93,
      defaultZoomLvl: 20,
      fisheye: false,
      caption: "",
      // navbar: false,
      navbar: "video autorotate gyroscope settings fullscreen",
      // touchmoveTwoFingers: true,
      plugins: [
        MarkersPlugin.withConfig({
          clickEventOnMarker: true,
          markers: [],
        }),
        GyroscopePlugin.withConfig({ moveMode: "fast" }),
        VideoPlugin.withConfig({
          bigbutton: false,
          keypoints: [
            { time: 0, position: { yaw: 0, pitch: 0 } },
            { time: 5, position: { yaw: -Math.PI / 4, pitch: Math.PI / 8 } },
            { time: 10, position: { yaw: -Math.PI / 2, pitch: 0 } },
            {
              time: 15,
              position: { yaw: (-3 * Math.PI) / 4, pitch: -Math.PI / 8 },
            },
            { time: 20, position: { yaw: -Math.PI, pitch: 0 } },
            {
              time: 25,
              position: { yaw: (-5 * Math.PI) / 4, pitch: Math.PI / 8 },
            },
            { time: 30, position: { yaw: (-3 * Math.PI) / 2, pitch: 0 } },
            {
              time: 35,
              position: { yaw: (-7 * Math.PI) / 4, pitch: -Math.PI / 8 },
            },
          ],
        }),

        AutorotatePlugin.withConfig({}),
        SettingsPlugin.withConfig({}),
        ResolutionPlugin.withConfig({
          defaultResolution: "UHD",
          resolutions: [
            {
              id: "UHD",
              label: "Ultra high",
              panorama: {
                source: "http://192.168.1.64:5173/src/assets/cam/2.mp4",
              },
            },
            {
              id: "HD",
              label: "High",
              panorama: {
                source: "http://192.168.1.64:5173/src/assets/cam/4.mp4",
              },
            },
          ],
        }),
      ],
    });

    gyroscopePluginRef.current = tmpViewer.getPlugin(
      GyroscopePlugin,
    ) as GyroscopePlugin;

    // gyroscopePluginRef.current?.start();

    const tmpResolutionPlugin = tmpViewer.getPlugin(
      ResolutionPlugin,
    ) as ResolutionPlugin;
    resolutionPluginRef.current = tmpResolutionPlugin;

    //标记插件
    const tmpMarkerPlugin = tmpViewer.getPlugin(MarkersPlugin) as MarkersPlugin;

    markerPluginRef.current = tmpMarkerPlugin;

    tmpMarkerPlugin.addEventListener(
      MarkersEvents.SelectMarkerEvent.type,
      (e) => {
        console.log(e);
      },
    );

    viewerRef.current = tmpViewer;

    //Viewer中的鼠标样式
    tmpViewer.setCursor("default");

    const loader = document.querySelector(".psv-loader");
    if (loader) {
      (loader as HTMLElement).style.display = "none";
    }

    //Viewer点击事件
    tmpViewer.addEventListener(ViewerEvents.ClickEvent.type, (e) => {
      console.log(e);
      if (posCntRef.current > 4) return;
      imagePositionsRef.current.push({ yaw: e.data.yaw, pitch: e.data.pitch });
      posCntRef.current++;
      console.log(posCntRef.current);
    });

    //Viewer准备完毕事件
    tmpViewer.addEventListener(ViewerEvents.ReadyEvent.type, () => {
      console.log("Viewer准备完毕");
    });

    //进度条事件
    tmpViewer.addEventListener(ViewerEvents.LoadProgressEvent.type, (e) => {
      setProgress(e.progress);
    });

    //场景开始加载事件
    tmpViewer.addEventListener(ViewerEvents.PanoramaLoadEvent.type, (e) => {
      console.log("场景加载中 → " + e.panorama);
      markerPluginRef.current?.clearMarkers();
      setIsLoading(true);
    });

    //场景加载完毕事件
    tmpViewer.addEventListener(ViewerEvents.PanoramaLoadedEvent.type, (e) => {
      console.log("场景加载完毕 → " + e.data.panorama);
      setIsLoading(false);
      initDone();
      setDataUrl("");
    });

    // 场景加载错误事件
    tmpViewer.addEventListener(ViewerEvents.PanoramaErrorEvent.type, (e) => {
      console.log("场景加载错误 → ", e.error);
    });

    // 场景过渡完成事件
    tmpViewer.addEventListener(ViewerEvents.TransitionDoneEvent.type, (e) => {
      console.log("场景过渡完成 → ", e);
    });

    // 视角更新事件
    tmpViewer.addEventListener(ViewerEvents.PositionUpdatedEvent.type, (e) => {
      // console.log("视角更新 → ", e);
      setPosition(e.position);
    });

    // 缩放更新事件
    tmpViewer.addEventListener(ViewerEvents.ZoomUpdatedEvent.type, (e) => {
      // console.log("缩放更新 → ", e.zoomLevel);
      setZoomLevel(e.zoomLevel);
    });

    // 键盘按键事件
    tmpViewer.addEventListener(ViewerEvents.KeypressEvent.type, (e) => {
      console.log("按键事件 → ", e.key);
    });

    // 尺寸更新事件
    tmpViewer.addEventListener(ViewerEvents.SizeUpdatedEvent.type, (e) => {
      console.log("尺寸更新 → ", e);
    });

    return () => {
      console.log("卸载");
      viewerRef?.current?.destroy();
      viewerRef.current = null;
      markerPluginRef.current = null;
      resolutionPluginRef.current = null;
      gyroscopePluginRef.current = null;
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); //viewerContainerRef.current

  const addMarker = (config: MarkerConfig) => {
    markerPluginRef.current?.addMarker(config, true);
  };

  function initDone() {
    // return;
    const baseUrl = "https://photo-sphere-viewer-data.netlify.app/assets/";

    addMarker({
      id: "marker-2",
      position: { pitch: 0.32, yaw: 0.11 },
      image: baseUrl + "pictos/pin-red.png",
      size: { width: 32, height: 32 },
      anchor: "bottom center",
      tooltip: "Disable scaling  2",
      hoverScale: false,
    });

    addMarker({
      id: "marker-3",
      position: { pitch: -0.05, yaw: 0.04 },
      image: baseUrl + "pictos/pin-blue.png",
      size: { width: 32, height: 32 },
      anchor: "bottom center",
      tooltip: "Custom scaling  3",
      hoverScale: { amount: 1, easing: "ease-in-out", duration: 1000 },
    });

    addMarker({
      id: "marker-4",
      position: { pitch: -0.05, yaw: 0.34 },
      // element: renderComponentToDOM(MarkerElement, {
      //   title: "点击",
      //   content: "内容",
      // }),
      element: renderComponentToDOM(RippleRingMarker, {}),
    });
  }

  return (
    <>
      <div
        ref={viewerContainerRef}
        style={{
          height: "calc(100vh - 160px)",
          width: "100vw",
          position: "relative",
        }}
      >
        <AnimatePresence>
          {dataUrl !== "" && (
            <motion.img
              key={"dataUrl"}
              src={dataUrl}
              alt=""
              initial={{
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: 2,
                opacity: 0,
              }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
              }}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                zIndex: 999,
                pointerEvents: "none",
              }}
              onAnimationComplete={() => {
                // 🔥 动画结束
                // setDataUrl("");
              }}
            />
          )}
        </AnimatePresence>

        {isLoading && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 2,
              padding: "10px",
              backgroundColor: "white",
              borderRadius: "10px",
              boxShadow:
                "0 6px 16px 0 rgba(0, 0, 0, 0.08),0 3px 6px -4px rgba(0, 0, 0, 0.12),0 9px 28px 8px rgba(0, 0, 0, 0.05)",
            }}
          >
            <Progress type="circle" percent={progress} strokeColor="#1677ff" />
          </div>
        )}
      </div>

      <div>
        <Space style={{ padding: "10px" }}>
          <Button
            onClick={() => {
              markerPluginRef.current?.clearMarkers();

              let armyaw = 0.04;
              if (Math.abs(armyaw - position.yaw) > Math.PI) {
                armyaw = 6.28 + armyaw;
              }

              // const zoomBack = viewerRef.current?.getZoomLevel() ?? 0;
              const zoomBack = 20;

              new utils.Animation({
                properties: {
                  zoom: {
                    start: zoomBack,
                    end: viewerRef.current?.config.maxFov ?? 100,
                  },
                  yaw: {
                    start: position.yaw,
                    end: armyaw,
                  },
                  pitch: {
                    start: position.pitch,
                    end: 0.0,
                  },
                },
                duration: 1000,
                easing: "outQuart",
                onTick: (properties) => {
                  // viewer.rotate({ yaw: properties.yaw, pitch: properties.pitch });
                  viewerRef.current?.zoom(properties.zoom);
                  viewerRef.current?.rotate({
                    yaw: properties.yaw,
                    pitch: properties.pitch,
                  });
                },
              }).then(() => {
                viewerRef.current?.addEventListener(
                  "render",
                  () => {
                    setDataUrl(
                      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                      // @ts-ignore
                      viewerRef.current?.renderer.renderer.domElement.toDataURL(),
                    );
                    viewerRef.current?.zoom(zoomBack);

                    markerPluginRef.current?.clearMarkers();
                    viewerRef.current?.setPanorama(
                      "http://192.168.1.64:5173/src/assets/cam/2.jpg",
                      { transition: false },
                    );
                  },
                  { once: true },
                );
                viewerRef.current?.needsUpdate();
              });
            }}
          >
            切换场景
          </Button>

          <Button
            onClick={() => {
              markerPluginRef.current?.clearMarkers();
              viewerRef.current?.setPanorama(
                "https://photo-sphere-viewer-data.netlify.app/assets/sphere.jpg",
              );
            }}
          >
            加载场景1
          </Button>

          <Button
            onClick={() => {
              markerPluginRef.current?.clearMarkers();
              viewerRef.current?.setPanorama(
                "https://photo-sphere-viewer-data.netlify.app/assets/artist-workshop.jpg",
              );
            }}
          >
            加载场景2
          </Button>

          <Button
            onClick={() => {
              markerPluginRef.current?.clearMarkers();
              viewerRef.current?.setPanorama(
                "https://three-js-360-viewer.vercel.app/street.webp",
              );
            }}
          >
            加载场景3
          </Button>

          <Button
            onClick={() => {
              markerPluginRef.current?.clearMarkers();
              viewerRef.current?.setPanorama(
                "https://three-js-360-viewer.vercel.app/mc-env.webp",
              );
            }}
          >
            加载场景4
          </Button>

          <Button
            onClick={() => {
              markerPluginRef.current?.clearMarkers();
              viewerRef.current?.setPanorama(
                "https://three-js-360-viewer.vercel.app/dust-2.webp",
              );
            }}
          >
            加载场景5
          </Button>

          <Button
            onClick={() => {
              markerPluginRef.current?.clearMarkers();
              viewerRef.current?.setPanorama(
                "http://192.168.1.64:5173/src/assets/cam/0.jpg",
              );
            }}
          >
            房间0
          </Button>

          <Button
            onClick={() => {
              markerPluginRef.current?.clearMarkers();
              viewerRef.current?.setPanorama(
                "http://192.168.1.64:5173/src/assets/cam/1.jpg",
              );
            }}
          >
            房间1
          </Button>

          <Button
            onClick={() => {
              markerPluginRef.current?.clearMarkers();
              viewerRef.current?.setPanorama(
                "http://192.168.1.64:5173/src/assets/cam/2.jpg",
              );
            }}
          >
            房间2
          </Button>

          <Button
            onClick={() => {
              markerPluginRef.current?.clearMarkers();
              viewerRef.current?.setPanorama(
                "http://192.168.1.64:5173/src/assets/cam/3.jpg",
              );
            }}
          >
            房间3
          </Button>

          <Button
            onClick={() => {
              markerPluginRef.current?.clearMarkers();
              viewerRef.current?.setPanorama(
                "http://192.168.1.64:5173/src/assets/cam/4.jpg",
              );
            }}
          >
            房间4
          </Button>

          <Button
            onClick={() => {
              addMarker({
                id: Math.random().toString(),
                position: imagePositionsRef.current[0],
                elementLayer: renderComponentToDOM(VideoElement, {
                  url: "http://192.168.1.64:5173/src/assets/cam/1.mp4",
                  width: 640,
                  height: 360,
                }),
                size: { width: 320, height: 180 },
              });
            }}
          >
            添加HTML元素
          </Button>
        </Space>
      </div>

      <Space style={{ padding: "10px" }}>
        <Button
          onClick={() => {
            if (posCntRef.current < 4) return;
            addMarker({
              id: "image",
              // imageLayer: "http://192.168.1.64:5173/src/assets/cam/sz.jpg",
              videoLayer: "http://192.168.1.64:5173/src/assets/cam/1.mp4",
              position: [
                imagePositionsRef.current[0],
                imagePositionsRef.current[1],
                imagePositionsRef.current[2],
                imagePositionsRef.current[3],
              ],
            });
          }}
        >
          添加图片
        </Button>

        <Button
          onClick={() => {
            imagePositionsRef.current = [];
            posCntRef.current = 0;
          }}
        >
          清空数据
        </Button>

        <InputNumber
          min={1}
          max={4}
          defaultValue={1}
          onChange={(value) => {
            curPosRef.current = value ?? 1;
          }}
          changeOnWheel
        />

        <Button
          onClick={() => {
            const curPos = imagePositionsRef.current[curPosRef.current - 1];
            imagePositionsRef.current[curPosRef.current - 1] = {
              yaw: curPos.yaw,
              pitch: curPos.pitch + 0.001,
            };
            markerPluginRef.current?.updateMarker({
              id: "image",
              // imageLayer: "http://192.168.1.64:5173/src/assets/cam/sz.jpg",
              videoLayer: "http://192.168.1.64:5173/src/assets/cam/1.mp4",
              position: [
                imagePositionsRef.current[0],
                imagePositionsRef.current[1],
                imagePositionsRef.current[2],
                imagePositionsRef.current[3],
              ],
            });
          }}
        >
          Y++
        </Button>

        <Button
          onClick={() => {
            const curPos = imagePositionsRef.current[curPosRef.current - 1];
            imagePositionsRef.current[curPosRef.current - 1] = {
              yaw: curPos.yaw,
              pitch: curPos.pitch - 0.001,
            };
            markerPluginRef.current?.updateMarker({
              id: "image",
              // imageLayer: "http://192.168.1.64:5173/src/assets/cam/sz.jpg",
              videoLayer: "http://192.168.1.64:5173/src/assets/cam/1.mp4",
              position: [
                imagePositionsRef.current[0],
                imagePositionsRef.current[1],
                imagePositionsRef.current[2],
                imagePositionsRef.current[3],
              ],
            });
          }}
        >
          Y--
        </Button>

        <Button
          onClick={() => {
            const curPos = imagePositionsRef.current[curPosRef.current - 1];
            imagePositionsRef.current[curPosRef.current - 1] = {
              yaw: curPos.yaw + 0.001,
              pitch: curPos.pitch,
            };
            markerPluginRef.current?.updateMarker({
              id: "image",
              // imageLayer: "http://192.168.1.64:5173/src/assets/cam/sz.jpg",
              videoLayer: "http://192.168.1.64:5173/src/assets/cam/1.mp4",
              position: [
                imagePositionsRef.current[0],
                imagePositionsRef.current[1],
                imagePositionsRef.current[2],
                imagePositionsRef.current[3],
              ],
            });
          }}
        >
          X++
        </Button>

        <Button
          onClick={() => {
            const curPos = imagePositionsRef.current[curPosRef.current - 1];
            imagePositionsRef.current[curPosRef.current - 1] = {
              yaw: curPos.yaw - 0.001,
              pitch: curPos.pitch,
            };
            markerPluginRef.current?.updateMarker({
              id: "image",
              // imageLayer: "http://192.168.1.64:5173/src/assets/cam/sz.jpg",
              videoLayer: "http://192.168.1.64:5173/src/assets/cam/1.mp4",
              position: [
                imagePositionsRef.current[0],
                imagePositionsRef.current[1],
                imagePositionsRef.current[2],
                imagePositionsRef.current[3],
              ],
            });
          }}
        >
          X--
        </Button>

        <Button
          onClick={() => {
            setDataUrl("");
          }}
        >
          隐藏Img标签
        </Button>

        <Button
          onClick={() => {
            resolutionPluginRef.current?.setResolutions([
              {
                id: "SD",
                label: "Standard",
                panorama: {
                  source: "http://192.168.1.64:5173/src/assets/cam/3.mp4",
                },
              },
            ]);
          }}
        >
          播放全景视频
        </Button>
      </Space>

      <div>{JSON.stringify(position)}</div>
      <div>{zoomLevel}</div>
      <RippleRingMarker />

      <div
        style={{
          position: "relative",
          height: "100px",
          width: "100px",
          // backgroundColor: "orange",
          margin: "50px",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%) scale(1)",
            backgroundColor: "#722ED1",
            borderRadius: "50%",
            width: "20px",
            height: "20px",
            zIndex: "1",
          }}
        ></div>

        <motion.div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            // transform: "translate(-50%, -50%) scale(1)",
            backgroundColor: "#722ED1",
            borderRadius: "50%",
            width: "20px",
            height: "20px",
            zIndex: "0",
            // border: `2px solid ${`white`}`,
          }}
          // initial={false}
          animate={{
            scale: [1, 2],
            // width: [size * 1, size * 2],
            // height: [size * 1, size * 2],
            opacity: [0, 0.6, 0],
            translateX: ["-50%", "-50%"],
            translateY: ["-50%", "-50%"],
          }}
          transition={{
            duration: 1,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        ></motion.div>
      </div>
    </>
  );
}

export default Map1;
