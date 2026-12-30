import {
  Group,
  Leafer,
  Line,
  Rect,
  Ellipse,
  Text,
  LeafHelper,
  PointerEvent,
  UI,
  Box,
} from "leafer-ui";
import { Shape } from "./Shape";
import { ShapeType } from "./ShapeType";
import "@leafer-in/animate";
import "@leafer-in/view";
import Hammer from "hammerjs";
import type { ShapeEventCallback } from "./ShapeEventCallback";
import { ShapeEventType } from "./ShapeEventType";

enum DragButtonType {
  Left = 0,
  Right = 2,
  Middle = 1,
}

export class ShapeDrawer {
  //画图对象
  private mapAllUI = new Map<string, UI>();
  private mapGroupUI = new Map<string, Group>();
  private mapPolylineUI = new Map<string, Line>();
  private mapRectangleUI = new Map<string, Rect>();
  private mapEllipseUI = new Map<string, Ellipse>();
  private mapArcUI = new Map<string, Ellipse>();
  private mapTextUI = new Map<string, Text>();

  //原始对象
  private mapAllShape = new Map<string, Shape>();
  private mapGroupShape = new Map<string, Shape>();
  private mapPolylineShape = new Map<string, Shape>();
  private mapRectangleShape = new Map<string, Shape>();
  private mapEllipseShape = new Map<string, Shape>();
  private mapArcShape = new Map<string, Shape>();
  private mapTextShape = new Map<string, Shape>();

  private hammer: HammerManager;
  private shapeContainer: HTMLElement;
  public shapeCanvas: HTMLCanvasElement;
  public leafer: Leafer;
  //private railwayMapConfig: RailMapConfig;
  private curveCurvature = 0.7;
  private mouseDownPosition = { x: 0, y: 0 };

  //平移缩放参数
  private pinchStartScale = 0;
  private deltaZoom = 0.02;
  public isAllowDrag = true;
  public isAllowZoom = true;
  private mapDragButton = DragButtonType.Left;

  //事件
  private shapeEvent = new Map<ShapeEventType, ShapeEventCallback[]>();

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
  public on(name: ShapeEventType, callback: ShapeEventCallback) {
    if (!this.shapeEvent.has(name)) {
      this.shapeEvent.set(name, []);
    }

    const callbacks = this.shapeEvent.get(name);
    if (callbacks) {
      callbacks.push(callback);
    }
  }

  //移除地图事件
  public off(name: ShapeEventType, callback: ShapeEventCallback) {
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
  public loadShapeData(data: Shape) {
    //清空数据
    this.clearData();

    //创建UI
    this.createUI(data);

    //添加元素事件
    this.addUiEvent();
  }

  //=================================================================================
  //清空数据
  private clearData() {
    this.mapAllUI.clear();
    this.mapGroupUI.clear();
    this.mapPolylineUI.clear();
    this.mapRectangleUI.clear();
    this.mapEllipseUI.clear();
    this.mapArcUI.clear();
    this.mapTextUI.clear();

    this.mapAllShape.clear();
    this.mapGroupShape.clear();
    this.mapPolylineShape.clear();
    this.mapRectangleShape.clear();
    this.mapEllipseShape.clear();
    this.mapArcShape.clear();
    this.mapTextShape.clear();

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
            if (this.mapAllShape.has(key)) {
              callback(
                key,
                event,
                this,
                ShapeEventType.MouseEnter,
                value,
                this.mapAllShape.get(key),
              );
              //event.stop();
            }
          });
        }
      });

      //鼠标离开事件
      value.on(PointerEvent.LEAVE, (event: PointerEvent) => {
        const callbacks = this.shapeEvent.get(ShapeEventType.MouseLeave);
        if (callbacks) {
          callbacks.forEach((callback) => {
            if (this.mapAllShape.has(key)) {
              callback(
                key,
                event,
                this,
                ShapeEventType.MouseLeave,
                value,
                this.mapAllShape.get(key),
              );
              //event.stop();
            }
          });
        }
      });

      //鼠标按下事件
      value.on(PointerEvent.DOWN, (event: PointerEvent) => {
        const callbacks = this.shapeEvent.get(ShapeEventType.MouseDown);
        if (callbacks) {
          callbacks.forEach((callback) => {
            if (this.mapAllShape.has(key)) {
              callback(
                key,
                event,
                this,
                ShapeEventType.MouseDown,
                value,
                this.mapAllShape.get(key),
              );
              //event.stop();
            }
          });
        }
      });

      //鼠标抬起事件
      value.on(PointerEvent.UP, (event: PointerEvent) => {
        const callbacks = this.shapeEvent.get(ShapeEventType.MouseUp);
        if (callbacks) {
          callbacks.forEach((callback) => {
            if (this.mapAllShape.has(key)) {
              callback(
                key,
                event,
                this,
                ShapeEventType.MouseUp,
                value,
                this.mapAllShape.get(key),
              );
              //event.stop();
            }
          });
        }
      });

      //TAP事件
      value.on(PointerEvent.TAP, (event: PointerEvent) => {
        const callbacks = this.shapeEvent.get(ShapeEventType.Tap);
        if (callbacks) {
          callbacks.forEach((callback) => {
            if (this.mapAllShape.has(key)) {
              callback(
                key,
                event,
                this,
                ShapeEventType.Tap,
                value,
                this.mapAllShape.get(key),
              );
              //event.stop();
            }
          });
        }
      });

      //DOUBLE_TAP事件
      value.on(PointerEvent.DOUBLE_TAP, (event: PointerEvent) => {
        const callbacks = this.shapeEvent.get(ShapeEventType.DoubleTap);
        if (callbacks) {
          callbacks.forEach((callback) => {
            if (this.mapAllShape.has(key)) {
              callback(
                key,
                event,
                this,
                ShapeEventType.DoubleTap,
                value,
                this.mapAllShape.get(key),
              );
              event.stop();
            }
          });
        }
      });

      //LONG_PRESS事件
      value.on(PointerEvent.LONG_PRESS, (event: PointerEvent) => {
        const callbacks = this.shapeEvent.get(ShapeEventType.LongPress);
        if (callbacks) {
          callbacks.forEach((callback) => {
            if (this.mapAllShape.has(key)) {
              callback(
                key,
                event,
                this,
                ShapeEventType.LongPress,
                value,
                this.mapAllShape.get(key),
              );
              //event.stop();
            }
          });
        }
      });

      //MENU事件
      value.on(PointerEvent.MENU, (event: PointerEvent) => {
        const callbacks = this.shapeEvent.get(ShapeEventType.Menu);
        if (callbacks) {
          callbacks.forEach((callback) => {
            if (this.mapAllShape.has(key)) {
              callback(
                key,
                event,
                this,
                ShapeEventType.Menu,
                value,
                this.mapAllShape.get(key),
              );
              //event.stop();
            }
          });
        }
      });
    }
  }

  //获取UI元素
  public getUiElement(name: string) {
    return this.mapAllUI.get(name);
  }

  //获取图形元素
  public getShapeElement(name: string) {
    return this.mapAllShape.get(name);
  }

  //=================================================================================
  //创建UI
  private createUI(data: Shape) {
    this.createGroup(this.leafer, data);
  }

  //创建组
  private createGroup(parent: Group, group: Shape) {
    if (
      group.type !== "Group" ||
      !group.children ||
      group.children.length === 0 ||
      group.visible == false
    )
      return;

    const name = group.name || "";
    this.mapGroupShape.set(name, group);
    this.mapAllShape.set(name, group);
    this.mapGroupUI.set(name, parent);
    this.mapAllUI.set(name, parent);

    for (const shape of group.children) {
      if (shape.type === ShapeType.Polyline) {
        this.createPolyline(parent, shape);
      } else if (shape.type === ShapeType.Rectangle) {
        this.createRectangle(parent, shape);
      } else if (shape.type === ShapeType.Ellipse) {
        this.createEllipse(parent, shape);
      } else if (shape.type === ShapeType.Arc) {
        this.createArc(parent, shape);
      } else if (shape.type === ShapeType.Text) {
        this.createText(parent, shape);
      } else if (shape.type === ShapeType.Group) {
        const group = new Box({
          name: name,
          className: name,
          x: shape.point?.x || 0,
          y: shape.point?.y || 0,
          width: shape.width || 0,
          height: shape.height || 0,
          rotation: shape.rotation || 0,
          visible: shape.visible || false,
          hitSelf: true,
          hitChildren: false,
          hitBox: true,
          // cursor: "pointer",
        });
        parent.add(group);
        this.createGroup(group, shape);
      }
    }
  }

  //创建折线
  private createPolyline(parent: Group, polyline: Shape) {
    const name = polyline.name || "";
    const p = new Line({
      name: name,
      className: name,
      points: polyline.points?.flatMap((p) => [p.x, p.y]) || [],
      strokeWidth: polyline.lineWidth || 0,
      stroke: this.getStrokeColor(polyline),
      strokeAlign: "center",
      dashPattern: this.getDashStyle(polyline),
      fill: this.getFillColor(polyline),
      closed: polyline.closed || false,
      curve: (polyline.curvature || 0) !== 0 ? this.curveCurvature : 0,
      visible: polyline.visible || false,
    });
    parent.add(p);

    this.mapPolylineShape.set(name, polyline);
    this.mapAllShape.set(name, polyline);
    this.mapPolylineUI.set(name, p);
    this.mapAllUI.set(name, p);
  }

  //创建矩形
  private createRectangle(parent: Group, rectangle: Shape) {
    const name = rectangle.name || "";

    const r = new Rect({
      name: name,
      className: name,
      x: rectangle.point?.x || 0,
      y: rectangle.point?.y || 0,
      width: rectangle.width || 0,
      height: rectangle.height || 0,
      strokeWidth: rectangle.lineWidth || 0,
      stroke: this.getStrokeColor(rectangle),
      strokeAlign: "center",
      dashPattern: this.getDashStyle(rectangle),
      fill: this.getFillColor(rectangle),
      cornerRadius: rectangle.roundRadius || 0,
      rotation: rectangle.rotation || 0,
      origin: "top-left",
      visible: rectangle.visible || false,
    });
    parent.add(r);

    this.mapRectangleShape.set(name, rectangle);
    this.mapAllShape.set(name, rectangle);
    this.mapRectangleUI.set(name, r);
    this.mapAllUI.set(name, r);
  }

  //创建圆形
  private createEllipse(parent: Group, ellipse: Shape) {
    const name = ellipse.name || "";

    const e = new Ellipse({
      name: name,
      className: name,
      x: (ellipse.point?.x || 0) - (ellipse.width || 0),
      y: (ellipse.point?.y || 0) - (ellipse.height || 0),
      width: (ellipse.width || 0) * 2,
      height: (ellipse.height || 0) * 2,
      strokeWidth: ellipse.lineWidth || 0,
      stroke: this.getStrokeColor(ellipse),
      strokeAlign: "center",
      dashPattern: this.getDashStyle(ellipse),
      fill: this.getFillColor(ellipse),
      rotation: ellipse.rotation || 0,
      origin: "center",
      visible: ellipse.visible || false,
    });
    parent.add(e);

    this.mapEllipseShape.set(name, ellipse);
    this.mapAllShape.set(name, ellipse);
    this.mapEllipseUI.set(name, e);
    this.mapAllUI.set(name, e);
  }

  //创建弧线
  private createArc(parent: Group, arc: Shape) {
    const name = arc.name || "";

    const a = new Ellipse({
      name: name,
      className: name,
      x: (arc.point?.x || 0) - (arc.width || 0),
      y: (arc.point?.y || 0) - (arc.height || 0),
      width: (arc.width || 0) * 2,
      height: (arc.height || 0) * 2,
      startAngle: arc.startAngle || 0,
      endAngle: (arc.startAngle || 0) + (arc.sweepAngle || 0),
      stroke: this.getStrokeColor(arc),
      strokeWidth: arc.lineWidth || 0,
      strokeAlign: "center",
      strokeCap: "round",
      fill: this.getFillColor(arc),
      rotation: arc.rotation || 0,
      origin: "center",
      visible: arc.visible || false,
    });

    parent.add(a);

    this.mapArcShape.set(name, arc);
    this.mapAllShape.set(name, arc);
    this.mapArcUI.set(name, a);
    this.mapAllUI.set(name, a);
  }

  //创建文本
  private createText(parent: Group, text: Shape) {
    const name = text.name || "";

    const t = new Text({
      name: name,
      className: name,
      x: text.point?.x || 0,
      y: (text.point?.y || 0) + 0,
      text: text.text || "",
      fontSize: text.fontSize || 0,
      fill: this.getFontColor(text),
      fontFamily: text.fontFamily || "宋体",
      fontWeight: this.getTextIsBold(text) ? "bold" : "normal",
      italic: this.getTextIsItalic(text),
      textAlign: this.getTextAlignment(text),
      verticalAlign: "top",
      lineHeight: {
        type: "percent",
        value: 1,
      },
      rotation: text.rotation || 0,
      origin: this.getTextRotationCenter(text),
      visible: text.visible || false,
      strokeAlign: "center",
    });
    parent.add(t);

    this.mapTextShape.set(name, text);
    this.mapAllShape.set(name, text);
    this.mapTextUI.set(name, t);
    this.mapAllUI.set(name, t);
  }

  //=================================================================================
  //获取线条颜色
  private getStrokeColor(shape: Shape) {
    return `rgba(${shape.lineColorR || 0}, ${shape.lineColorG || 0}, ${
      shape.lineColorB || 0
    }, ${(shape.lineColorA || 0) / 255})`;
  }

  //获取填充颜色
  private getFillColor(shape: Shape) {
    return `rgba(${shape.fillColorR || 0}, ${shape.fillColorG || 0}, ${
      shape.fillColorB || 0
    }, ${(shape.fillColorA || 0) / 255})`;
  }

  //获取字体颜色
  private getFontColor(shape: Shape) {
    return `rgba(${shape.fontColorR || 0}, ${shape.fontColorG || 0}, ${
      shape.fontColorB || 0
    }, ${(shape.fontColorA || 0) / 255})`;
  }

  //获取虚线样式
  private getDashStyle(shape: Shape) {
    if (shape.lineStyle === 1) return [15, 10]; // Dash
    if (shape.lineStyle === 2) return [5, 5]; // Dot
    return undefined; // Solid
  }

  //获取文本对齐方式
  private getTextAlignment(shape: Shape) {
    if (shape.textAlignment === 0) return "left";
    if (shape.textAlignment === 1) return "center";
    if (shape.textAlignment === 2) return "right";
    return "left";
  }

  //获取文本旋转中心
  private getTextRotationCenter(shape: Shape) {
    if (shape.textAlignment === 0) return "top-left";
    if (shape.textAlignment === 1) return "top";
    if (shape.textAlignment === 2) return "top-right";
    return "top-left";
  }

  // 判断字体是否为粗体
  private getTextIsBold(shape: Shape): boolean {
    if (!shape) return false;
    if (!shape.fontStyle) return false;
    return (shape.fontStyle & 1) !== 0;
  }

  // 判断字体是否为斜体
  private getTextIsItalic(shape: Shape): boolean {
    if (!shape) return false;
    if (!shape.fontStyle) return false;
    return (shape.fontStyle & 2) !== 0;
  }
}
