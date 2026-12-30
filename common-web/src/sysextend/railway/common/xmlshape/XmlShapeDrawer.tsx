import { Group, Leafer, LeafHelper, PointerEvent, UI, Path } from "leafer-ui";

import "@leafer-in/animate";
import "@leafer-in/view";
import Hammer from "hammerjs";
import type { XmlLine } from "./XmlLine";
import type { XmlArc } from "./XmlArc";
import type { XmlShape } from "./XmlShape";
import { ShapeEventType } from "../shape/ShapeEventType";
import type { XmlShapeEventCallback } from "./XmlShapeEventCallback";

enum DragButtonType {
  Left = 0,
  Right = 2,
  Middle = 1,
}

export class XmlShapeDrawer {
  //画图对象
  private mapAllUI = new Map<string, UI>();

  //原始对象
  private mapAllXmlObject = new Map<string, XmlLine | XmlArc>();
  private mapXmlLine = new Map<string, XmlLine>();
  private mapXmlArc = new Map<string, XmlArc>();

  private hammer: HammerManager;
  private shapeContainer: HTMLElement;
  public shapeCanvas: HTMLCanvasElement;
  public leafer: Leafer;
  private mouseDownPosition = { x: 0, y: 0 };

  private strokeWidth = 1;
  private strokeColor = "yellow";

  //平移缩放参数
  private pinchStartScale = 0;
  private deltaZoom = 0.2;
  public isAllowDrag = true;
  public isAllowZoom = true;
  private mapDragButton = DragButtonType.Left;

  //事件
  private shapeEvent = new Map<ShapeEventType, XmlShapeEventCallback[]>();

  //=================================================================================
  //构造函数
  constructor(container: HTMLElement) {
    this.shapeContainer = container;
    this.leafer = new Leafer({
      view: this.shapeContainer,
    });
    this.shapeCanvas = this.leafer.view as HTMLCanvasElement;

    this.hammer = new Hammer(this.shapeCanvas, {
      inputClass: Hammer.TouchInput,
    });
    this.hammer.get("pinch").set({ enable: true });
    this.hammer.get("pan").set({
      pointers: 1,
      threshold: 0,
    });

    // 初始化事件
    this.initEvent();
  }

  //销毁函数
  destroy() {
    // 销毁事件
    this.destroyEvent();
    // 销毁Leafer实例
    this.leafer.destroy(true);
    // 销毁手势事件与Hammer实例
    this.hammer.destroy();
  }

  //初始化事件
  private initEvent() {
    // 手势平移事件
    this.hammer.on("panstart", (event) => {
      if (this.isAllowDrag) {
        event.preventDefault();
        this.mouseDownPosition.x = event.center.x;
        this.mouseDownPosition.y = event.center.y;
      }
    });
    this.hammer.on("panmove", (event) => {
      if (this.isAllowDrag) {
        event.preventDefault();
        this.leafer?.move(
          event.center.x - this.mouseDownPosition.x,
          event.center.y - this.mouseDownPosition.y,
        );
        this.mouseDownPosition.x = event.center.x;
        this.mouseDownPosition.y = event.center.y;
      }
    });

    // 手势缩放事件
    this.hammer.on("pinchstart", (event) => {
      if (this.isAllowZoom) {
        event.preventDefault();
        this.pinchStartScale = event.scale;
      }
    });
    this.hammer.on("pinchmove", (event) => {
      if (this.isAllowZoom) {
        event.preventDefault();
        const deltaScale = event.scale - this.pinchStartScale;
        const scale = 1 + deltaScale;
        LeafHelper.zoomOfWorld(
          this.leafer,
          { x: event.center.x, y: event.center.y },
          scale,
        );
        this.pinchStartScale = event.scale;
      }
    });

    // 鼠标事件
    this.shapeCanvas.addEventListener("mousedown", this.canvasMouseDownEvent);
    this.shapeCanvas.addEventListener("mouseup", this.canvasMouseUpEvent);
    this.shapeCanvas.addEventListener("mousemove", this.canvasMouseMoveEvent);
    this.shapeCanvas.addEventListener("wheel", this.canvasMouseWheelEvent);
    this.shapeCanvas.addEventListener(
      "contextmenu",
      this.canvasContextMenuEvent,
    );
  }

  //销毁事件
  private destroyEvent() {
    // 鼠标事件
    this.shapeCanvas.removeEventListener(
      "mousedown",
      this.canvasMouseDownEvent,
    );
    this.shapeCanvas.removeEventListener("mouseup", this.canvasMouseUpEvent);
    this.shapeCanvas.removeEventListener(
      "mousemove",
      this.canvasMouseMoveEvent,
    );
    this.shapeCanvas.removeEventListener("wheel", this.canvasMouseWheelEvent);
    this.shapeCanvas.removeEventListener(
      "contextmenu",
      this.canvasContextMenuEvent,
    );
  }
  //=================================================================================
  //添加地图事件
  public on(name: ShapeEventType, callback: XmlShapeEventCallback) {
    if (!this.shapeEvent.has(name)) {
      this.shapeEvent.set(name, []);
    }

    const callbacks = this.shapeEvent.get(name);
    if (callbacks) {
      callbacks.push(callback);
    }
  }

  //移除地图事件
  public off(name: ShapeEventType, callback: XmlShapeEventCallback) {
    const callbacks = this.shapeEvent.get(name);
    if (callbacks) {
      callbacks.splice(callbacks.indexOf(callback), 1);
    }
  }

  //=================================================================================
  //设置视图位置参数
  public setViewConfig(view: {
    x: number;
    y: number;
    scaleX: number;
    scaleY: number;
  }) {
    this.leafer.x = view.x;
    this.leafer.y = view.y;
    this.leafer.scaleX = view.scaleX;
    this.leafer.scaleY = view.scaleY;
  }

  //获取当前视图位置参数
  public getViewConfig() {
    return {
      x: this.leafer.x,
      y: this.leafer.y,
      scaleX: this.leafer.scaleX,
      scaleY: this.leafer.scaleY,
    };
  }

  //=================================================================================
  //平移
  private canvasMouseDownEvent = (e: MouseEvent) => {
    if (e.button === this.mapDragButton) {
      e.preventDefault();
      this.mouseDownPosition.x = e.offsetX;
      this.mouseDownPosition.y = e.offsetY;
    }
  };

  private canvasMouseUpEvent = (e: MouseEvent) => {
    if (
      e.button === this.mapDragButton &&
      this.mapDragButton === DragButtonType.Right
    ) {
      e.preventDefault();
    }
  };

  private canvasMouseMoveEvent = (e: MouseEvent) => {
    if (
      (this.mapDragButton === DragButtonType.Left && e.buttons & 1) ||
      (this.mapDragButton === DragButtonType.Right && e.buttons & 2) ||
      (this.mapDragButton === DragButtonType.Middle && e.buttons & 4)
    ) {
      if (this.isAllowDrag) {
        e.preventDefault();
        this.leafer.move(
          e.offsetX - this.mouseDownPosition.x,
          e.offsetY - this.mouseDownPosition.y,
        );
        this.mouseDownPosition.x = e.offsetX;
        this.mouseDownPosition.y = e.offsetY;
      }
    }
  };

  //缩放
  private canvasMouseWheelEvent = (e: WheelEvent) => {
    if (this.isAllowZoom) {
      e.preventDefault();
      const scale = e.deltaY < 0 ? 1 + this.deltaZoom : 1 - this.deltaZoom;
      LeafHelper.zoomOfWorld(
        this.leafer,
        { x: e.offsetX, y: e.offsetY },
        scale,
      );
    }
  };

  private canvasContextMenuEvent = (e: MouseEvent) => {
    e.preventDefault();
  };

  //=================================================================================
  //加载底图数据
  public loadShapeData(data: XmlShape) {
    //清空数据
    this.clearData();

    //创建UI
    this.createUI(data);

    //添加UI事件
    this.addUiEvent();
  }

  //=================================================================================
  //清空数据
  private clearData() {
    this.mapAllUI.clear();

    this.mapAllXmlObject.clear();
    this.mapXmlLine.clear();
    this.mapXmlArc.clear();

    this.leafer.clear();
  }
  //=================================================================================

  //添加UI事件
  private addUiEvent() {
    for (const [key, value] of this.mapAllUI) {
      //鼠标进入事件
      value.on(PointerEvent.ENTER, (event: PointerEvent) => {
        const callbacks = this.shapeEvent.get(ShapeEventType.MouseEnter);
        if (callbacks) {
          callbacks.forEach((callback) => {
            callback(
              key,
              event,
              this,
              ShapeEventType.MouseEnter,
              value,
              this.mapAllXmlObject.get(key),
            );
          });
        }
      });

      //鼠标离开事件
      value.on(PointerEvent.LEAVE, (event: PointerEvent) => {
        const callbacks = this.shapeEvent.get(ShapeEventType.MouseLeave);
        if (callbacks) {
          callbacks.forEach((callback) => {
            callback(
              key,
              event,
              this,
              ShapeEventType.MouseLeave,
              value,
              this.mapAllXmlObject.get(key),
            );
          });
        }
      });

      //鼠标按下事件
      value.on(PointerEvent.DOWN, (event: PointerEvent) => {
        const callbacks = this.shapeEvent.get(ShapeEventType.MouseDown);
        if (callbacks) {
          callbacks.forEach((callback) => {
            callback(
              key,
              event,
              this,
              ShapeEventType.MouseDown,
              value,
              this.mapAllXmlObject.get(key),
            );
          });
        }
      });

      //鼠标抬起事件
      value.on(PointerEvent.UP, (event: PointerEvent) => {
        const callbacks = this.shapeEvent.get(ShapeEventType.MouseUp);
        if (callbacks) {
          callbacks.forEach((callback) => {
            callback(
              key,
              event,
              this,
              ShapeEventType.MouseUp,
              value,
              this.mapAllXmlObject.get(key),
            );
          });
        }
      });

      //TAP事件
      value.on(PointerEvent.TAP, (event: PointerEvent) => {
        const callbacks = this.shapeEvent.get(ShapeEventType.Tap);
        if (callbacks) {
          callbacks.forEach((callback) => {
            callback(
              key,
              event,
              this,
              ShapeEventType.Tap,
              value,
              this.mapAllXmlObject.get(key),
            );
          });
        }
      });

      //DOUBLE_TAP事件
      value.on(PointerEvent.DOUBLE_TAP, (event: PointerEvent) => {
        const callbacks = this.shapeEvent.get(ShapeEventType.DoubleTap);
        if (callbacks) {
          callbacks.forEach((callback) => {
            callback(
              key,
              event,
              this,
              ShapeEventType.DoubleTap,
              value,
              this.mapAllXmlObject.get(key),
            );
          });
        }
      });

      //LONG_PRESS事件
      value.on(PointerEvent.LONG_PRESS, (event: PointerEvent) => {
        const callbacks = this.shapeEvent.get(ShapeEventType.LongPress);
        if (callbacks) {
          callbacks.forEach((callback) => {
            callback(
              key,
              event,
              this,
              ShapeEventType.LongPress,
              value,
              this.mapAllXmlObject.get(key),
            );
          });
        }
      });

      //MENU事件
      value.on(PointerEvent.MENU, (event: PointerEvent) => {
        const callbacks = this.shapeEvent.get(ShapeEventType.Menu);
        if (callbacks) {
          callbacks.forEach((callback) => {
            callback(
              key,
              event,
              this,
              ShapeEventType.Menu,
              value,
              this.mapAllXmlObject.get(key),
            );
          });
        }
      });
    }
  }

  //=================================================================================

  //获取UI元素
  public getUiElement(name: string) {
    return this.mapAllUI.get(name);
  }

  //=================================================================================
  //创建UI
  private createUI(data: XmlShape) {
    data.StationRoutes.Edge.forEach((edge) => {
      if (edge.Line) {
        this.createXmlLines(this.leafer, edge.Line);
      }
      if (edge.Arc) {
        this.createXmlArcs(this.leafer, edge.Arc);
      }
    });
  }

  // 创建折线
  private createXmlLines(parent: Group, xmlLine: XmlLine | XmlLine[]) {
    if (Array.isArray(xmlLine)) {
      xmlLine.forEach((line) => {
        this.drawXmlLine(parent, line);
      });
    } else {
      this.drawXmlLine(parent, xmlLine);
    }
  }

  // 绘制折线
  private drawXmlLine(parent: Group, xmlLine: XmlLine) {
    const name = "Line-" + xmlLine.LineID;
    const line = new Path({
      name: name,
      className: name,
      path: `M ${xmlLine.x0} ${xmlLine.y0} L ${xmlLine.x1} ${xmlLine.y1}`,
      strokeWidth: this.strokeWidth,
      stroke: this.strokeColor,
      strokeAlign: "center",
      strokeCap: "round",
      // strokeScaleFixed: true, // 固定线宽，不受视图放大影响
      visible: true,
    });
    parent.add(line);

    this.mapXmlLine.set(name, xmlLine);
    this.mapAllXmlObject.set(name, xmlLine);
    this.mapAllUI.set(name, line);
  }

  // 创建弧线
  private createXmlArcs(parent: Group, xmlArc: XmlArc | XmlArc[]) {
    if (Array.isArray(xmlArc)) {
      xmlArc.forEach((arc) => {
        this.drawXmlArc(parent, arc);
      });
    } else {
      this.drawXmlArc(parent, xmlArc);
    }
  }

  // 绘制弧线
  private drawXmlArc(parent: Group, xmlArc: XmlArc) {
    const name = "Arc-" + xmlArc.ArcID;
    const arc = new Path({
      name: name,
      className: name,
      path: this.getXmlArcSvgPathData(xmlArc),
      strokeWidth: this.strokeWidth,
      stroke: this.strokeColor,
      strokeAlign: "center",
      strokeCap: "round",
      // strokeScaleFixed: true, // 固定线宽，不受视图放大影响
      visible: true,
    });
    parent.add(arc);

    this.mapXmlArc.set(name, xmlArc);
    this.mapAllXmlObject.set(name, xmlArc);
    this.mapAllUI.set(name, arc);
  }

  private getXmlArcSvgPathData(arc: XmlArc): string {
    const { x, y, x0, y0, x1, y1, r, swa } = arc;

    // 1. 判定大弧还是小弧
    const largeArcFlag = Math.abs(swa) > 180 ? 1 : 0;

    // 2. 判定方向 (Sweep Flag)
    // 如果你的 swa 已经定义了正负方向，直接使用：
    let sweepFlag = swa > 0 ? 1 : 0;

    // 3. 安全校验（可选）：如果担心 swa 与坐标不符，可以用叉积校验
    const cp = (x0 - x) * (y1 - y) - (y0 - y) * (x1 - x);
    sweepFlag = cp > 0 ? 1 : 0;

    return `M ${x0} ${y0} A ${r} ${r} 0 ${largeArcFlag} ${sweepFlag} ${x1} ${y1}`;
  }
}
