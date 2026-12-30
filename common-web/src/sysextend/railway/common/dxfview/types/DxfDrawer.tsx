import { Ellipse, Group, Leafer, LeafHelper, Path, Text, UI } from "leafer-ui";

import "@leafer-in/animate";
import "@leafer-in/view";
import Hammer from "hammerjs";
import {
  arcPoints,
  canvasPoint,
  containsPoint,
  dashPattern,
  DEG,
  ellipsePoints,
  finitePoint,
  joinEdges,
  ocsMatrix,
  pointsPath,
  polylinePoints,
  signedArea,
  splinePoints,
  sweep,
  type Point,
} from "./DxfGeometry";

import {
  is3DFaceEntity,
  isArcEntity,
  isAttdefEntity,
  isAttribEntity,
  isCircleEntity,
  isDimensionEntity,
  isEllipseEntity,
  isHatchEntity,
  isInsertEntity,
  isLeaderEntity,
  isLineEntity,
  isMLeaderEntity,
  isPointEntity,
  isPolylineEntity,
  isSolidEntity,
  isSplineEntity,
  isTextEntity,
  parseDxf,
  type DxfAttdefEntity,
  type DxfAttribEntity,
  type DxfData,
  type DxfEllipseEntity,
  type DxfEntity,
  type DxfEntityBase,
  type DxfHatchEntity,
  type DxfInsertEntity,
  type DxfPolylineEntity,
  type DxfSplineEntity,
  type DxfTextEntity,
  type DxfVertex,
} from "dxf-render/parser";

enum DragButtonType {
  Left = 0,
  Right = 2,
  Middle = 1,
}

// 文字字体，测量与绘制需要使用同一字体
const TEXT_FONT_FAMILY = '"SimSun", "宋体", "Noto Serif SC", serif';

export interface CadViewerOptions {
  /** 字体名称到 TTF / OTF / WOFF / WOFF2 地址的映射，地址需要允许跨域访问。 */
  fontSources?: Record<string, string>;
  /** 网络字体单次加载超时，默认 5000ms。 */
  fontTimeoutMs?: number;
  /** 缺失字体的开源替代字体样式表；false 表示禁用此网络回退，仍可使用本机字体和 fontSources。 */
  fallbackFontStylesheetUrl?: string | false;
  /** 未指定线宽时的屏幕像素宽度。 */
  strokeWidth?: number;
}

//
type DrawingStyle = {
  layer: string;
  color: number;
  lineType: string;
  lineweight: number;
};
type RenderMetadata = {
  elevation?: number;
  backwards?: boolean;
  mirrored?: boolean;
  obliqueAngle?: number;
  is3dPolyline?: boolean;
};
export interface CadRenderReport {
  drawn: Record<string, number>;
  unsupported: Record<string, number>;
  approximated: Record<string, number>;
  skipped: Record<string, number>;
  errors: { type: string; handle?: string; message: string }[];
}

const FALLBACK_FONT_STYLESHEET =
  "https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400&display=swap";

// AutoCAD 颜色索引（ACI）调色板，用于解析 DXF 的 62 组码颜色
const ACI_COLORS = [
  0x000000, 0xff0000, 0xffff00, 0x00ff00, 0x00ffff, 0x0000ff, 0xff00ff,
  0xffffff, 0x808080, 0xc0c0c0, 0xff0000, 0xff7f7f, 0xcc0000, 0xcc6666,
  0x990000, 0x994c4c, 0x7f0000, 0x7f3f3f, 0x4c0000, 0x4c2626, 0xff3f00,
  0xff9f7f, 0xcc3300, 0xcc7f66, 0x992600, 0x995f4c, 0x7f1f00, 0x7f4f3f,
  0x4c1300, 0x4c2f26, 0xff7f00, 0xffbf7f, 0xcc6600, 0xcc9966, 0x994c00,
  0x99724c, 0x7f3f00, 0x7f5f3f, 0x4c2600, 0x4c3926, 0xffbf00, 0xffdf7f,
  0xcc9900, 0xccb266, 0x997200, 0x99854c, 0x7f5f00, 0x7f6f3f, 0x4c3900,
  0x4c4226, 0xffff00, 0xffff7f, 0xcccc00, 0xcccc66, 0x989800, 0x98984c,
  0x7f7f00, 0x7f7f3f, 0x4c4c00, 0x4c4c26, 0xbfff00, 0xdfff7f, 0x99cc00,
  0xb2cc66, 0x729800, 0x85984c, 0x5f7f00, 0x6f7f3f, 0x394c00, 0x424c26,
  0x7fff00, 0xbfff7f, 0x66cc00, 0x99cc66, 0x4c9800, 0x72984c, 0x3f7f00,
  0x5f7f3f, 0x264c00, 0x394c26, 0x3fff00, 0x9fff7f, 0x33cc00, 0x7fcc66,
  0x269800, 0x5f984c, 0x1f7f00, 0x4f7f3f, 0x134c00, 0x2f4c26, 0x00ff00,
  0x7fff7f, 0x00cc00, 0x66cc66, 0x009800, 0x4c984c, 0x007f00, 0x3f7f3f,
  0x004c00, 0x264c26, 0x00ff3f, 0x7fff9f, 0x00cc33, 0x66cc7f, 0x009826,
  0x4c985f, 0x007f1f, 0x3f7f4f, 0x004c13, 0x264c2f, 0x00ff7f, 0x7fffbf,
  0x00cc66, 0x66cc99, 0x00984c, 0x4c9872, 0x007f3f, 0x3f7f5f, 0x004c26,
  0x264c39, 0x00ffbf, 0x7fffdf, 0x00cc99, 0x66ccb2, 0x009872, 0x4c9885,
  0x007f5f, 0x3f7f6f, 0x004c39, 0x264c42, 0x00ffff, 0x7fffff, 0x00cccc,
  0x66cccc, 0x009898, 0x4c9898, 0x007f7f, 0x3f7f7f, 0x004c4c, 0x264c4c,
  0x00bfff, 0x7fdfff, 0x0099cc, 0x66b2cc, 0x007298, 0x4c8598, 0x005f7f,
  0x3f6f7f, 0x00394c, 0x26424c, 0x007fff, 0x7fbfff, 0x0066cc, 0x6699cc,
  0x004c98, 0x4c7298, 0x003f7f, 0x3f5f7f, 0x00264c, 0x26394c, 0x003fff,
  0x7f9fff, 0x0033cc, 0x667fcc, 0x002698, 0x4c5f98, 0x001f7f, 0x3f4f7f,
  0x00134c, 0x262f4c, 0x0000ff, 0x7f7fff, 0x0000cc, 0x6666cc, 0x000098,
  0x4c4c98, 0x00007f, 0x3f3f7f, 0x00004c, 0x26264c, 0x3f00ff, 0x9f7fff,
  0x3300cc, 0x7f66cc, 0x260098, 0x5f4c98, 0x1f007f, 0x4f3f7f, 0x13004c,
  0x2f264c, 0x7f00ff, 0xbf7fff, 0x6600cc, 0x9966cc, 0x4c0098, 0x724c98,
  0x3f007f, 0x5f3f7f, 0x26004c, 0x39264c, 0xbf00ff, 0xdf7fff, 0x9900cc,
  0xb266cc, 0x720098, 0x854c98, 0x5f007f, 0x6f3f7f, 0x39004c, 0x42264c,
  0xff00ff, 0xff7fff, 0xcc00cc, 0xcc66cc, 0x980098, 0x984c98, 0x7f007f,
  0x7f3f7f, 0x4c004c, 0x4c264c, 0xff00bf, 0xff7fdf, 0xcc0099, 0xcc66b2,
  0x980072, 0x984c85, 0x7f005f, 0x7f3f6f, 0x4c0039, 0x4c2642, 0xff007f,
  0xff7fbf, 0xcc0066, 0xcc6699, 0x98004c, 0x984c72, 0x7f003f, 0x7f3f5f,
  0x4c0026, 0x4c2639, 0xff003f, 0xff7f9f, 0xcc0033, 0xcc667f, 0x980026,
  0x984c5f, 0x7f001f, 0x7f3f4f, 0x4c0013, 0x4c262f, 0x333333, 0x5b5b5b,
  0x848484, 0xadadad, 0xd6d6d6, 0xffffff,
];

export class DxfDrawer {
  private static fontLoads = new Map<string, Promise<string | undefined>>();
  private static fontStylesheets = new Map<string, Promise<void>>();
  private static fontId = 0;
  private fontFamilies = new Map<string, string>();
  private textMeasureContext?: CanvasRenderingContext2D;
  private loadVersion = 0;
  private destroyed = false;
  private drawingStyle?: DrawingStyle;
  private renderReport: CadRenderReport = {
    drawn: {},
    unsupported: {},
    approximated: {},
    skipped: {},
    errors: [],
  };

  //画图对象
  private mapAllUI = new Map<string, UI>();

  //原始对象
  // private mapAllXmlObject = new Map<string, XmlLine | XmlArc>();
  // private mapXmlLine = new Map<string, XmlLine>();
  // private mapXmlArc = new Map<string, XmlArc>();

  private hammer: HammerManager;
  private shapeContainer: HTMLElement;
  public shapeCanvas: HTMLCanvasElement;
  public leafer: Leafer;
  private mouseDownPosition = { x: 0, y: 0 };

  // private strokeWidth = 1.5;
  // private strokeColor = "yellow";

  //平移缩放参数
  private pinchStartScale = 0;
  private deltaZoom = 0.2;
  public isAllowDrag = true;
  public isAllowZoom = true;
  private mapDragButton = DragButtonType.Left;

  private dxfObject: DxfData | null = null;

  //事件
  // private shapeEvent = new Map<ShapeEventType, XmlShapeEventCallback[]>();

  //=================================================================================
  /** 创建绘图实例，初始化画布、触摸手势和交互事件。 */
  constructor(
    container: HTMLElement,
    private options: CadViewerOptions = {},
  ) {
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

  /** 释放画布、手势和事件资源，使尚未完成的加载任务失效。 */
  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    this.loadVersion++;
    // 销毁事件
    this.destroyEvent();
    // 销毁Leafer实例
    this.leafer.destroy(true);
    // 销毁手势事件与Hammer实例
    this.hammer.destroy();
  }

  /** 绑定触摸平移、双指缩放及鼠标交互事件。 */
  private initEvent() {
    // 手势平移事件
    this.hammer.on(
      "panstart" /** 开始触摸平移时记录手势中心，作为位移计算的起点。 */,
      (event) => {
        if (this.isAllowDrag) {
          event.preventDefault();
          this.mouseDownPosition.x = event.center.x;
          this.mouseDownPosition.y = event.center.y;
        }
      },
    );
    this.hammer.on(
      "panmove" /** 按手势中心的位移增量平移画布，并更新上一次位置。 */,
      (event) => {
        if (this.isAllowDrag) {
          event.preventDefault();
          this.leafer?.move(
            event.center.x - this.mouseDownPosition.x,
            event.center.y - this.mouseDownPosition.y,
          );
          this.mouseDownPosition.x = event.center.x;
          this.mouseDownPosition.y = event.center.y;
        }
      },
    );

    // 手势缩放事件
    this.hammer.on("pinchstart" /** 记录双指缩放的初始比例。 */, (event) => {
      if (this.isAllowZoom) {
        event.preventDefault();
        this.pinchStartScale = event.scale;
      }
    });
    this.hammer.on(
      "pinchmove" /** 计算相邻双指事件的缩放比，以画布内的手势中心执行缩放。 */,
      (event) => {
        if (this.isAllowZoom) {
          event.preventDefault();
          const scale = event.scale / (this.pinchStartScale || 1);
          const rect = this.shapeCanvas.getBoundingClientRect();
          LeafHelper.zoomOfWorld(
            this.leafer,
            { x: event.center.x - rect.left, y: event.center.y - rect.top },
            scale,
          );
          this.pinchStartScale = event.scale;
        }
      },
    );

    // 鼠标事件
    this.shapeCanvas.addEventListener("mousedown", this.canvasMouseDownEvent);
    this.shapeCanvas.addEventListener("mouseup", this.canvasMouseUpEvent);
    this.shapeCanvas.addEventListener("mousemove", this.canvasMouseMoveEvent);
    this.shapeCanvas.addEventListener("wheel", this.canvasMouseWheelEvent, {
      passive: false,
    });
    this.shapeCanvas.addEventListener(
      "contextmenu",
      this.canvasContextMenuEvent,
    );
  }

  /** 移除画布上的鼠标和菜单事件，防止销毁后继续响应。 */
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
  /** 设置画布的平移位置和横纵缩放比例。 */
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

  /** 读取当前画布的平移位置和横纵缩放比例。 */
  public getViewConfig() {
    return {
      x: this.leafer.x,
      y: this.leafer.y,
      scaleX: this.leafer.scaleX,
      scaleY: this.leafer.scaleY,
    };
  }

  //=================================================================================
  /** 按下配置的拖拽键时记录鼠标起点，并阻止默认行为。 */
  private canvasMouseDownEvent = (e: MouseEvent) => {
    if (e.button === this.mapDragButton) {
      e.preventDefault();
      this.mouseDownPosition.x = e.offsetX;
      this.mouseDownPosition.y = e.offsetY;
    }
  };

  /** 松开右键拖拽时阻止浏览器的默认处理。 */
  private canvasMouseUpEvent = (e: MouseEvent) => {
    if (
      e.button === this.mapDragButton &&
      this.mapDragButton === DragButtonType.Right
    ) {
      e.preventDefault();
    }
  };

  /** 按住配置的鼠标键移动时，按位移增量平移画布。 */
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

  /** 根据滚轮方向，以鼠标位置为中心缩放画布。 */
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

  /** 屏蔽画布上的浏览器右键菜单。 */
  private canvasContextMenuEvent = (e: MouseEvent) => {
    e.preventDefault();
  };

  //=================================================================================
  /** 加载 DXF 并绘制实体，仅对最新有效结果执行自动适配。 */
  public async loadShapeData(data: string) {
    if (this.destroyed) return;
    const version = ++this.loadVersion;
    //清空数据
    this.clearData();

    // const parser = new DxfParserJson();
    // const parsedDxf = parser.parseSync(data);

    // saveAs(new Blob([JSON.stringify(parsedDxf, null, 2)]), "parsedDxf.json");

    //创建UI
    await this.createUI(data, version);
    if (
      this.destroyed ||
      version !== this.loadVersion ||
      !this.leafer.children.length
    )
      return;

    //添加UI事件
    // this.addUiEvent();

    this.leafer.zoom("fit", 20, undefined, 0.5);
  }

  //=================================================================================
  /** 清空绘图节点、实体索引、字体映射和渲染统计。 */
  private clearData() {
    this.mapAllUI.clear();
    this.dxfObject = null;
    this.fontFamilies.clear();
    this.drawingStyle = undefined;
    this.renderReport = {
      drawn: {},
      unsupported: {},
      approximated: {},
      skipped: {},
      errors: [],
    };

    // this.mapAllXmlObject.clear();
    // this.mapXmlLine.clear();
    // this.mapXmlArc.clear();

    this.leafer.clear();
  }
  /** 按实体名称或句柄索引查找对应的绘图节点。 */
  public getUiElement(name: string) {
    return this.mapAllUI.get(name);
  }

  /** 返回渲染统计副本，避免调用方修改内部记录。 */
  public getRenderReport(): CadRenderReport {
    return {
      drawn: { ...this.renderReport.drawn },
      unsupported: { ...this.renderReport.unsupported },
      approximated: { ...this.renderReport.approximated },
      skipped: { ...this.renderReport.skipped },
      errors: this.renderReport.errors.map(
        /** 复制单条异常记录，避免对外暴露内部对象引用。 */
        (error) => ({ ...error }),
      ),
    };
  }

  /** 累计指定近似绘制功能的使用次数。 */
  private noteApproximation(feature: string) {
    const items = (this.renderReport.approximated ??= {});
    items[feature] = (items[feature] ?? 0) + 1;
  }

  /** 按原因累计被跳过的实体或绘制项目。 */
  private noteSkipped(reason: string) {
    const items = (this.renderReport.skipped ??= {});
    items[reason] = (items[reason] ?? 0) + 1;
  }

  /** 结合属性显示模式和 Invisible 标志，返回属性隐藏原因。 */
  private attributeHiddenReason(entity: DxfAttdefEntity | DxfAttribEntity) {
    const mode = Number(this.dxfObject?.header?.$ATTMODE ?? 1);
    if (mode === 0) return "attributeModeOff";
    if (mode !== 2 && entity.invisible) return "attributeInvisible";
    return undefined;
  }

  //=================================================================================
  /** 解析 DXF、补齐元数据并加载字体，再绘制当前有效版本的图纸。 */
  private async createUI(data: string, version: number) {
    try {
      const dxf: DxfData | null = parseDxf(data);

      if (dxf) {
        this.restoreRenderMetadata(dxf, data);
        const families = await this.prepareFonts(dxf);
        // 切换图纸或销毁后，旧字体请求不能覆盖当前图纸。
        if (this.destroyed || version !== this.loadVersion) return;
        this.dxfObject = dxf;
        this.fontFamilies = families;
        this.drawEntitys(dxf.entities);
        // console.log(dxf);
        // dxf.entities.forEach((entity) => {
        //   // this.drawEntity(entity);
        // });
      }
    } catch (err) {
      if (!this.destroyed && version === this.loadVersion)
        this.renderReport.errors.push({
          type: "DXF",
          message: err instanceof Error ? err.message : String(err),
        });
      console.error(err);
    }
  }

  /** 从原始组码恢复解析器遗漏的图层、文字、属性及高程信息。 */
  private restoreRenderMetadata(dxf: DxfData, data: string) {
    const records = new Map<string, [number, string][]>();
    const lines = data.split(/\r?\n/);
    let record: [number, string][] = [];
    /** 保存当前原始记录，恢复图层元数据并建立句柄索引。 */
    const save = () => {
      /** 读取当前原始记录中指定组码的首个值。 */
      const get = (code: number) =>
        record.find(
          /** 按组码匹配当前记录字段。 */
          ([key]) => key === code,
        )?.[1];
      if (get(0) === "LAYER") {
        const layer = dxf.tables?.layer?.layers?.[get(2) ?? ""];
        if (layer && get(370) != null)
          (layer as typeof layer & { lineweight: number }).lineweight = Number(
            get(370),
          );
        if (layer && get(420) != null) layer.color = Number(get(420));
      }
      const handle = get(5);
      if (handle) records.set(handle.toUpperCase(), record);
    };
    for (let i = 0; i + 1 < lines.length; i += 2) {
      const code = Number(lines[i].trim());
      if (code === 0) {
        save();
        record = [];
      }
      record.push([
        code,
        code === 1 || code === 3 ? lines[i + 1] : lines[i + 1].trim(),
      ]);
    }
    save();
    /** 递归遍历实体和插入属性，用原始记录补齐绘图所需字段。 */
    const visit = (entities: DxfEntity[]) => {
      for (const entity of entities) {
        if (isInsertEntity(entity)) visit(entity.attribs ?? []);
        const values = records.get(String(entity.handle ?? "").toUpperCase());
        if (!values) continue;
        /** 读取当前实体原始组码的首个值。 */
        const get = (code: number) =>
          values.find(
            /** 查找与目标组码一致的实体字段。 */
            ([key]) => key === code,
          )?.[1];
        const metadata = entity as DxfEntity & RenderMetadata;
        // 多行属性的 Xrecord 也可能包含组码 70；只有属性子类的第一组才是属性标志。
        if (isAttdefEntity(entity) || isAttribEntity(entity)) {
          const flags = Number(get(70) ?? 0);
          entity.invisible = !!(flags & 1);
          entity.constant = !!(flags & 2);
        }
        if (
          isTextEntity(entity) ||
          isAttdefEntity(entity) ||
          isAttribEntity(entity)
        ) {
          const chunks = values.filter(
            /** 筛选正文组码和 MTEXT 的续接文本组码。 */
            ([code]) => code === 1 || (entity.type === "MTEXT" && code === 3),
          );
          if (chunks.length)
            entity.text = chunks
              .map(
                /** 提取文本片段内容，按原始顺序拼接正文。 */
                ([, value]) => value,
              )
              .join("");
        }
        if (entity.type === "TEXT") {
          const flags = Number(get(71) ?? 0);
          metadata.backwards = !!(flags & 2);
          metadata.mirrored = !!(flags & 4);
          metadata.obliqueAngle = Number(get(51) ?? 0);
        }
        if (isTextEntity(entity) && entity.type === "MTEXT") {
          // MTEXT 同时给出旋转角和方向向量时，最后出现的字段优先。
          const direction = values
            .filter(
              /** 保留方向向量和旋转角字段，以判断最后出现的方向设置。 */
              ([code]) => code === 11 || code === 50,
            )
            .at(-1);
          if (direction?.[0] === 50) {
            const angle = Number(direction[1]);
            entity.directionVector = {
              x: Math.cos(angle),
              y: Math.sin(angle),
              z: 0,
            };
          }
        }
        if (entity.type === "LWPOLYLINE" && get(38) != null)
          metadata.elevation = Number(get(38));
        if (entity.type === "POLYLINE" && get(30) != null)
          metadata.elevation = Number(get(30));
        if (entity.type === "HATCH" && get(30) != null)
          metadata.elevation = Number(get(30));
      }
    };
    visit(dxf.entities);
    for (const block of Object.values(dxf.blocks ?? {}))
      visit(block.entities ?? []);
  }

  /** 按实体、图层和父块继承关系，解析颜色、线型和线宽。 */
  private resolveDrawingStyle(entity: DxfEntityBase): DrawingStyle {
    const inherited = this.drawingStyle;
    const layerName =
      !entity.layer || entity.layer === "0"
        ? (inherited?.layer ?? "0")
        : entity.layer;
    const layer = Object.values(
      this.dxfObject?.tables?.layer?.layers ?? {},
    ).find(
      /** 忽略大小写匹配实体解析后的图层名称。 */
      (item) => item.name.toLowerCase() === layerName.toLowerCase(),
    );
    const index = Math.abs(entity.colorIndex ?? 256);
    const color =
      entity.color ??
      (index === 0
        ? (inherited?.color ?? 0xffffff)
        : index < 256
          ? ACI_COLORS[index]
          : (layer?.color ?? ACI_COLORS[Math.abs(layer?.colorIndex ?? 7)])) ??
      0xffffff;
    let lineType = entity.lineType ?? "BYLAYER";
    if (lineType.toUpperCase() === "BYLAYER")
      lineType = layer?.lineType ?? "Continuous";
    if (lineType.toUpperCase() === "BYBLOCK")
      lineType = inherited?.lineType ?? "Continuous";
    let lineweight = entity.lineweight ?? -1;
    if (lineweight === -1)
      lineweight =
        (layer as { lineweight?: number } | undefined)?.lineweight ?? -3;
    if (lineweight === -2) lineweight = inherited?.lineweight ?? -3;
    if (lineweight < 0)
      lineweight = Number(this.dxfObject?.header?.$LWDEFAULT ?? 25);
    return { layer: layerName, color, lineType, lineweight };
  }

  /** 将 DXF 线型、比例和线宽转换为 Leafer 描边配置。 */
  private getStrokeStyle(entity: DxfEntityBase, fallback: number) {
    const style = this.resolveDrawingStyle(entity);
    const lineType = Object.values(
      this.dxfObject?.tables?.lineType?.lineTypes ?? {},
    ).find(
      /** 忽略大小写匹配最终使用的线型名称。 */
      (item) => item.name.toLowerCase() === style.lineType.toLowerCase(),
    );
    const scale = Math.abs(
      (entity.lineTypeScale ?? 1) *
        Number(this.dxfObject?.header?.$LTSCALE ?? 1),
    );
    const width =
      this.dxfObject?.header?.$LWDISPLAY === true
        ? Math.max(0.5, ((style.lineweight / 100) * 96) / 25.4)
        : fallback;
    return {
      stroke: this.rgbToHex(style.color),
      strokeWidth: width,
      strokeScaleFixed: true as const,
      dashPattern: dashPattern(lineType?.pattern ?? [], scale),
      strokeCap: "butt" as const,
      strokeJoin: "miter" as const,
    };
  }

  /** 去除字体路径、浏览器字体扩展名和特殊字符，空名称默认使用宋体。 */
  private normalizeFontName(name?: string) {
    return (
      (name || "SimSun")
        .split(/[\\/]/)
        .pop()!
        .replace(/\.(ttf|otf|woff2?)$/i, "")
        .replace(/^@/, "")
        .replace(/["\\]/g, "") || "SimSun"
    );
  }

  /** 为字体加载设置超时，并在任务结束后清除定时器。 */
  private async withFontTimeout<T>(task: Promise<T>): Promise<T> {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      return await Promise.race([
        task,
        new Promise<never>(
          /** 创建超时拒绝任务，与字体加载结果竞争。 */ (_, reject) => {
            timer = setTimeout(
              /** 达到等待时限时终止本次字体等待。 */
              () => reject(new Error("CAD 字体加载超时")),
              this.options.fontTimeoutMs ?? 5000,
            );
          },
        ),
      ]);
    } finally {
      clearTimeout(timer);
    }
  }

  /** 加载并缓存本机或指定地址的字体，成功后注册到文档字体集合。 */
  private loadFontFace(name: string, url?: string) {
    const key = JSON.stringify([name.toLowerCase(), url ?? null]);
    let pending = DxfDrawer.fontLoads.get(key);
    if (!pending) {
      pending = (
        /** 创建独立字体族，加载字体并在成功后注册。 */
        async () => {
          const family = `CadViewerFont${++DxfDrawer.fontId}`;
          const face = new FontFace(
            family,
            url
              ? `url(${JSON.stringify(url)})`
              : `local(${JSON.stringify(name)})`,
          );
          await this.withFontTimeout(face.load());
          // 超时后完成的请求不会加入字体集合，防止排版完成后字宽突然改变。
          document.fonts.add(face);
          return family;
        }
      )().catch(
        /** 移除失败的字体缓存，让后续加载可以重试。 */
        () => {
          DxfDrawer.fontLoads.delete(key);
          return undefined;
        },
      );
      DxfDrawer.fontLoads.set(key, pending);
    }
    return pending;
  }

  /** 加载并缓存网络字体样式表，失败时清理链接并允许后续重试。 */
  private loadFontStylesheet(url: string) {
    let pending = DxfDrawer.fontStylesheets.get(url);
    if (!pending) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = url;
      const loaded = new Promise<void>(
        /** 将样式表的加载和失败事件转换为异步结果。 */ (resolve, reject) => {
          link.onload = /** 样式表加载成功时完成等待。 */ () => resolve();
          link.onerror =
            /** 样式表加载失败时返回错误。 */
            () => reject(new Error("CAD 网络字体样式表加载失败"));
          document.head.appendChild(link);
        },
      );
      pending = this.withFontTimeout(loaded)
        .catch(
          /** 加载失败或超时时删除样式表链接及缓存，再传递错误。 */
          (error) => {
            link.remove();
            DxfDrawer.fontStylesheets.delete(url);
            throw error;
          },
        )
        .finally(
          /** 等待结束后解除样式表事件回调。 */
          () => {
            link.onload = link.onerror = null;
          },
        );
      DxfDrawer.fontStylesheets.set(url, pending);
    }
    return pending;
  }

  /** 收集文字和字体，依次尝试原字体、配置字体、宋体和网络替代字体。 */
  private async prepareFonts(dxf: DxfData) {
    const resolved = new Map<string, string>();
    if (typeof FontFace === "undefined" || !document.fonts) return resolved;

    const styles = Object.values(dxf.tables?.style?.styles ?? {});
    const needed = new Map<string, { name: string; characters: Set<string> }>();
    /** 递归收集文字和属性使用的字体及字符集合。 */
    const collect = (entities: DxfEntity[]) => {
      for (const entity of entities) {
        if (isInsertEntity(entity)) collect(entity.attribs ?? []);
        if (
          !isTextEntity(entity) &&
          !isAttdefEntity(entity) &&
          !isAttribEntity(entity)
        )
          continue;
        const style = styles.find(
          /** 忽略大小写匹配文字引用的样式。 */
          (item) => item.name.toLowerCase() === entity.textStyle?.toLowerCase(),
        );
        const inlineFont =
          entity.type === "MTEXT"
            ? /\\[fF]([^;|]+)[^;]*;/.exec(entity.text ?? "")?.[1]
            : undefined;
        const name = this.normalizeFontName(inlineFont ?? style?.fontFile);
        const key = name.toLowerCase();
        if (!needed.has(key)) needed.set(key, { name, characters: new Set() });
        const text = this.cleanDxfText(
          isAttdefEntity(entity)
            ? entity.tag || entity.text || ""
            : (entity.text ?? ""),
          entity.type === "MTEXT",
        );
        for (const char of text) needed.get(key)!.characters.add(char);
      }
    };
    collect(dxf.entities);
    for (const block of Object.values(dxf.blocks ?? {}))
      collect(block.entities ?? []);

    const sources = new Map(
      Object.entries(this.options.fontSources ?? {}).map(
        /** 统一配置字体名称的格式，建立名称到资源地址的映射。 */
        ([name, url]) => [this.normalizeFontName(name).toLowerCase(), url],
      ),
    );
    await Promise.all(
      [...needed].map(
        /** 并行准备一种字体，按回退顺序加载并记录最终字体族。 */
        async ([key, { name, characters }]) => {
          let family =
            /\.shx$/i.test(name) || /^(txt|simplex|complex)$/i.test(name)
              ? undefined
              : await this.loadFontFace(name);
          if (!family && sources.has(key))
            family = await this.loadFontFace(name, sources.get(key));
          // 缺失字体（含 SHX）统一优先回退本机宋体，避免网络字体抢先替代。
          if (!family)
            family =
              (await this.loadFontFace("SimSun")) ??
              (await this.loadFontFace("宋体"));
          const stylesheet =
            this.options.fallbackFontStylesheetUrl ?? FALLBACK_FONT_STYLESHEET;
          if (!family && stylesheet !== false) {
            try {
              await this.loadFontStylesheet(stylesheet);
              // 本机无宋体时使用开源宋体风格替代字体。
              const fallback = "Noto Serif SC";
              const faces = await this.withFontTimeout(
                document.fonts.load(
                  `16px "${fallback}"`,
                  [...characters].join("") || "CAD文字",
                ),
              );
              if (faces.length) family = fallback;
            } catch {
              // 网络不可用或字体服务拒绝访问时继续使用浏览器回退字体。
            }
          }
          if (family) resolved.set(key, family);
        },
      ),
    );
    return resolved;
  }

  /** 将顶层 DXF 实体绘制到主画布，使用配置的默认线宽。 */
  private drawEntitys(entities: DxfEntity[]) {
    // 先估算图纸范围，用于确定线宽，避免 zoom fit 后线条细到不可见
    // const strokeWidth = this.getStrokeWidth(entities);
    this.drawEntitiesTo(this.leafer, entities, this.options.strokeWidth ?? 2);
  }

  /** 将实体集合绘制到指定容器，传递线宽和块嵌套深度。 */
  private drawEntitiesTo(
    parent: Group | Leafer,
    entities: DxfEntity[],
    strokeWidth: number,
    depth = 0,
  ) {
    for (const entity of entities) {
      this.drawEntity(parent, entity, strokeWidth, depth);
    }
  }

  /** 过滤不可见实体，应用继承样式与 OCS 变换，隔离单个实体的绘制异常。 */
  private drawEntity(
    parent: Group | Leafer,
    entity: DxfEntity,
    strokeWidth: number,
    depth = 0,
  ) {
    if (depth > 16) {
      this.renderReport.errors.push({
        type: entity.type,
        handle: String(entity.handle ?? ""),
        message: "块引用递归超过 16 层，已跳过循环引用",
      });
      return;
    }
    const previous = this.drawingStyle;
    const style = this.resolveDrawingStyle(entity);
    if (entity.visible === false) {
      this.noteSkipped("entityInvisible");
      return;
    }
    if (entity.inPaperSpace) {
      this.noteSkipped("paperSpace");
      return;
    }
    if (this.isLayerHidden({ layer: style.layer })) {
      this.noteSkipped(
        this.getLayer(style.layer)?.frozen ? "layerFrozen" : "layerOff",
      );
      return;
    }
    if (isAttribEntity(entity) || (isAttdefEntity(entity) && depth > 0)) {
      const reason = this.attributeHiddenReason(entity);
      if (reason) {
        this.noteSkipped(reason);
        return;
      }
    } else if (isAttdefEntity(entity) && entity.invisible) {
      this.noteSkipped("attributeInvisible");
      return;
    }
    const effective = { ...entity, ...style } as DxfEntity;
    this.drawingStyle = style;
    const before = parent.children.length;
    let plane: Group | undefined;
    try {
      let target = parent;
      if (
        [
          "CIRCLE",
          "ARC",
          "LWPOLYLINE",
          "POLYLINE",
          "TEXT",
          "ATTDEF",
          "ATTRIB",
          "SOLID",
          "HATCH",
        ].includes(entity.type) &&
        !(entity as RenderMetadata).is3dPolyline
      ) {
        const metadata = entity as DxfEntity &
          RenderMetadata & {
            extrusionDirection?: DxfVertex;
            center?: DxfVertex;
            startPoint?: DxfVertex;
            position?: DxfVertex;
          };
        const elevation =
          metadata.elevation ??
          metadata.center?.z ??
          metadata.startPoint?.z ??
          metadata.position?.z ??
          0;
        const matrix = ocsMatrix(metadata.extrusionDirection, elevation);
        if (
          Math.abs(matrix.a - 1) +
            Math.abs(matrix.b) +
            Math.abs(matrix.c) +
            Math.abs(matrix.d - 1) +
            Math.abs(matrix.e) +
            Math.abs(matrix.f) >
          1e-10
        ) {
          const group = new Group();
          group.setTransform(matrix);
          parent.add(group);
          plane = group;
          target = group;
        }
      }
      this.drawEntityGeometry(target, effective, strokeWidth, depth);
      if (plane && !plane.children.length) plane.remove();
      if (parent.children.length > before) {
        this.renderReport.drawn[entity.type] =
          (this.renderReport.drawn[entity.type] ?? 0) + 1;
        if (entity.handle != null && !this.mapAllUI.has(String(entity.handle)))
          this.mapAllUI.set(
            String(entity.handle),
            parent.children[before] as UI,
          );
      }
    } catch (error) {
      if (plane && !plane.children.length) plane.remove();
      this.renderReport.errors.push({
        type: entity.type,
        handle: String(entity.handle ?? ""),
        message: error instanceof Error ? error.message : String(error),
      });
    } finally {
      this.drawingStyle = previous;
    }
  }

  /** 按实体类型分发几何绘制，记录尚不支持的 DXF 类型。 */
  private drawEntityGeometry(
    parent: Group | Leafer,
    entity: DxfEntity,
    strokeWidth: number,
    depth: number,
  ) {
    if (isLineEntity(entity)) {
      const [start, end] = entity.vertices;
      if (!finitePoint(start) || !finitePoint(end))
        throw new Error("直线端点无效");
      this.addStrokePath(
        parent,
        entity,
        `M ${start.x} ${-start.y} L ${end.x} ${-end.y}`,
        strokeWidth,
      );
    } else if (isPolylineEntity(entity)) {
      this.drawPolyline(parent, entity, strokeWidth);
    } else if (isCircleEntity(entity)) {
      const { center, radius } = entity;
      if (!finitePoint(center) || !(radius > 0) || !Number.isFinite(radius))
        throw new Error("圆半径无效");
      parent.add(
        new Ellipse({
          x: center.x - radius,
          y: -center.y - radius,
          width: radius * 2,
          height: radius * 2,
          ...this.getStrokeStyle(entity, strokeWidth),
          fill: undefined,
        }),
      );
    } else if (isArcEntity(entity)) {
      this.addStrokePath(
        parent,
        entity,
        this.getArcPath(
          entity.center,
          entity.radius,
          entity.startAngle,
          entity.endAngle,
        ),
        strokeWidth,
      );
    } else if (isEllipseEntity(entity)) {
      this.addStrokePath(
        parent,
        entity,
        this.getEllipsePath(entity),
        strokeWidth,
      );
    } else if (isSplineEntity(entity)) {
      const points = this.getSplinePoints(entity);
      this.addStrokePath(
        parent,
        entity,
        pointsPath(points, entity.closed === true),
        strokeWidth,
      );
    } else if (isTextEntity(entity)) {
      this.drawText(parent, entity);
    } else if (isAttdefEntity(entity)) {
      // 模型空间中的独立属性定义显示标记名（组码 2），不是默认值（组码 1）。
      // 块内常量属性仍显示默认值，普通块属性由 INSERT 上的 ATTRIB 提供。
      this.drawText(
        parent,
        depth === 0 ? { ...entity, text: entity.tag || entity.text } : entity,
      );
    } else if (isAttribEntity(entity)) {
      this.drawText(parent, entity);
    } else if (isInsertEntity(entity)) {
      this.drawInsert(parent, entity, strokeWidth, depth);
    } else if (isSolidEntity(entity)) {
      // SOLID 的第 3、4 个点顺序与常规多边形相反
      const [p0, p1, p2, fourth] = entity.points;
      const p3 = fourth ?? p2;
      parent.add(
        new Path({
          path: `M ${p0.x} ${-p0.y} L ${p1.x} ${-p1.y} L ${p3.x} ${-p3.y} L ${p2.x} ${-p2.y} Z`,
          fill: this.getEntityColor(entity),
        }),
      );
    } else if (is3DFaceEntity(entity)) {
      const vertices = entity.vertices;
      let path = "";
      for (let i = 0; i < vertices.length; i++) {
        if ((entity.edgeFlags ?? 0) & (1 << i)) continue;
        const a = vertices[i],
          b = vertices[(i + 1) % vertices.length];
        path += `M ${a.x} ${-a.y} L ${b.x} ${-b.y} `;
      }
      this.addStrokePath(parent, entity, path, strokeWidth);
    } else if (isPointEntity(entity)) {
      if (!finitePoint(entity.position)) throw new Error("点坐标无效");
      const { x, y } = entity.position;
      const mode = Number(this.dxfObject?.header?.$PDMODE ?? 0);
      if ((mode & 15) === 1 && !(mode & 96)) {
        this.noteSkipped("pointMode");
        return;
      }
      if (mode === 0) {
        parent.add(
          new Path({
            path: `M ${x} ${-y} L ${x + 1e-9} ${-y}`,
            stroke: this.getEntityColor(entity),
            strokeWidth: 1.5,
            strokeCap: "round",
            strokeScaleFixed: true,
          }),
        );
        return;
      }
      const size =
        Number(this.dxfObject?.header?.$PDSIZE ?? 0) > 0
          ? Number(this.dxfObject?.header?.$PDSIZE) / 2
          : strokeWidth * 2;
      if (Number(this.dxfObject?.header?.$PDSIZE ?? 0) <= 0)
        this.noteApproximation("POINT_VIEW_SIZE");
      const glyph = mode & 15;
      const path =
        glyph === 3
          ? `M ${x - size} ${-y - size} L ${x + size} ${-y + size} M ${x - size} ${-y + size} L ${x + size} ${-y - size}`
          : glyph === 4
            ? `M ${x} ${-y} L ${x} ${-y + size}`
            : glyph === 2
              ? `M ${x - size} ${-y} L ${x + size} ${-y} M ${x} ${-y - size} L ${x} ${-y + size}`
              : "";
      this.addStrokePath(parent, entity, path, strokeWidth);
      if (mode & 32)
        parent.add(
          new Ellipse({
            x: x - size,
            y: -y - size,
            width: size * 2,
            height: size * 2,
            ...this.getStrokeStyle(entity, strokeWidth),
            fill: undefined,
          }),
        );
      if (mode & 64)
        this.addStrokePath(
          parent,
          entity,
          `M ${x - size} ${-y - size} L ${x + size} ${-y - size} L ${x + size} ${-y + size} L ${x - size} ${-y + size} Z`,
          strokeWidth,
        );
    } else if (isHatchEntity(entity)) {
      this.drawHatch(parent, entity, strokeWidth);
    } else if (isDimensionEntity(entity)) {
      // 标注的外观由匿名块中的实体描述
      const block = entity.block
        ? this.dxfObject?.blocks?.[entity.block]
        : undefined;
      if (block) {
        for (const child of block.entities) {
          this.drawEntity(parent, child, strokeWidth, depth + 1);
        }
      } else {
        this.renderReport.unsupported.DIMENSION =
          (this.renderReport.unsupported.DIMENSION ?? 0) + 1;
      }
    } else if (isLeaderEntity(entity)) {
      if (entity.pathType === 1) this.noteApproximation("LEADER_SPLINE");
      this.addStrokePath(
        parent,
        entity,
        this.getPolylinePath(entity.vertices, false),
        strokeWidth,
      );
      if (entity.arrowHeadFlag !== 0)
        this.drawLeaderArrow(
          parent,
          entity,
          entity.vertices,
          entity.arrowSize ?? 3,
        );
    } else if (isMLeaderEntity(entity)) {
      if (entity.leaderLineType === 2)
        this.noteApproximation("MULTILEADER_SPLINE");
      if (
        entity.styleHandle ||
        entity.textColorRaw != null ||
        entity.leaderLineColorRaw != null
      )
        this.noteApproximation("MULTILEADER_STYLE");
      for (const branch of entity.leaders) {
        for (const line of branch.lines) {
          if (entity.leaderLineType === 0) continue;
          this.addStrokePath(
            parent,
            entity,
            this.getPolylinePath(line.vertices, false),
            strokeWidth,
          );
          if (entity.hasArrowHead !== false)
            this.drawLeaderArrow(
              parent,
              entity,
              line.vertices,
              entity.arrowSize ?? 3,
            );
        }
        if (
          entity.leaderLineType !== 0 &&
          branch.lastLeaderPoint &&
          branch.doglegVector &&
          branch.doglegLength
        ) {
          const p = branch.lastLeaderPoint;
          this.addStrokePath(
            parent,
            entity,
            pointsPath([
              canvasPoint(p),
              {
                x: p.x + branch.doglegVector.x * branch.doglegLength,
                y: -p.y - branch.doglegVector.y * branch.doglegLength,
              },
            ]),
            strokeWidth,
          );
        }
      }
      if (entity.text && entity.textPosition && entity.textHeight) {
        this.drawText(parent, {
          ...entity,
          type: "MTEXT",
          text: entity.text,
          position: entity.textPosition,
          height: entity.textHeight,
        });
      }
    } else if (entity.type !== "VIEWPORT") {
      this.renderReport.unsupported[entity.type] =
        (this.renderReport.unsupported[entity.type] ?? 0) + 1;
    } else {
      this.noteSkipped("viewport");
    }
  }

  /** 展开块引用和阵列，应用插入变换，分别绘制常量属性及实际属性。 */
  private drawInsert(
    parent: Group | Leafer,
    entity: DxfInsertEntity,
    strokeWidth: number,
    depth: number,
  ) {
    const block = this.dxfObject?.blocks?.[entity.name];
    if (!block || block.paperSpace) {
      if (!block)
        this.renderReport.unsupported.INSERT =
          (this.renderReport.unsupported.INSERT ?? 0) + 1;
      else this.noteSkipped("paperSpaceBlock");
      return;
    }
    if (!finitePoint(entity.position)) throw new Error("块插入点无效");

    const rotation = entity.rotation ?? 0;
    const radians = (rotation * Math.PI) / 180;
    const columnCount = Math.max(1, Math.floor(entity.columnCount ?? 1));
    const rowCount = Math.max(1, Math.floor(entity.rowCount ?? 1));
    if (
      !Number.isFinite(columnCount * rowCount) ||
      columnCount * rowCount > 10000
    )
      throw new Error("块阵列超过 10000 个实例，已跳过");
    const columnSpacing = entity.columnSpacing ?? 0;
    const rowSpacing = entity.rowSpacing ?? 0;

    for (let row = 0; row < rowCount; row++) {
      for (let column = 0; column < columnCount; column++) {
        // 阵列偏移是在块的局部坐标系中计算的，需要跟随插入旋转
        const offsetX = column * columnSpacing;
        const offsetY = row * rowSpacing;
        const x =
          entity.position.x +
          offsetX * Math.cos(radians) -
          offsetY * Math.sin(radians);
        const y =
          entity.position.y +
          offsetX * Math.sin(radians) +
          offsetY * Math.cos(radians);

        const group = new Group({
          x,
          y: -y,
          rotation: -rotation,
          scaleX: entity.xScale ?? 1,
          scaleY: entity.yScale ?? 1,
        });
        // 块内坐标以块基点为原点；基点偏移也必须参与缩放和旋转。
        const content = new Group({
          x: -(block.position?.x ?? 0),
          y: block.position?.y ?? 0,
        });
        group.add(content);

        for (const child of block.entities) {
          // ATTDEF 只是属性模板，实际值由插入实体上的 ATTRIB 提供
          if (isAttdefEntity(child) && !child.constant) {
            this.noteSkipped("attributeTemplate");
            continue;
          }
          if (
            isAttdefEntity(child) &&
            entity.attribs?.some(
              /** 检查属性定义是否已有同名实际属性，避免重复绘制。 */
              (attrib) => attrib.tag === child.tag,
            )
          ) {
            this.noteSkipped("attributeTemplateReplaced");
            continue;
          }
          this.drawEntity(content, child, strokeWidth, depth + 1);
        }

        const matrix = ocsMatrix(
          entity.extrusionDirection,
          entity.position.z ?? 0,
        );
        if (
          content.children.length &&
          Math.abs(matrix.a - 1) +
            Math.abs(matrix.b) +
            Math.abs(matrix.c) +
            Math.abs(matrix.d - 1) +
            Math.abs(matrix.e) +
            Math.abs(matrix.f) >
            1e-10
        ) {
          const plane = new Group();
          plane.setTransform(matrix);
          plane.add(group);
          parent.add(plane);
        } else if (content.children.length) parent.add(group);

        // 属性值只需要在第一个实例上绘制
        if (row === 0 && column === 0 && entity.attribs?.length) {
          for (const attrib of entity.attribs) {
            // ATTRIB 的坐标、高度、旋转已经是在块所在坐标系中的绝对值，不能再叠加插入变换
            this.drawEntity(parent, attrib, strokeWidth, depth + 1);
          }
        }
      }
    }
  }

  /** 优先求取控制点样条采样，无可用结果时使用拟合点回退。 */
  private getSplinePoints(entity: DxfSplineEntity): Point[] {
    const controls = entity.controlPoints ?? [];
    const degree = entity.degree ?? entity.degreeOfSplineCurve ?? 3;
    const points = splinePoints(
      controls,
      degree,
      entity.knotValues ?? [],
      entity.weights,
    );
    if (points.length) return points;
    // 只有拟合点、没有完整 NURBS 数据时明确报告，不能把控制多边形冒充曲线。
    this.renderReport.unsupported.SPLINE =
      (this.renderReport.unsupported.SPLINE ?? 0) + 1;
    return (entity.fitPoints ?? []).map(canvasPoint);
  }

  /** 绘制含凸度圆弧的多段线，处理固定宽度和变宽轮廓。 */
  private drawPolyline(
    parent: Group | Leafer,
    entity: DxfPolylineEntity,
    strokeWidth: number,
  ) {
    if (entity.isPolyfaceMesh || entity.is3dPolygonMesh) {
      this.renderReport.unsupported[entity.type] =
        (this.renderReport.unsupported[entity.type] ?? 0) + 1;
      return;
    }
    const vertices = entity.vertices;
    if (
      vertices.some(
        /** 检查多段线是否含无效顶点坐标。 */
        (p) => !finitePoint(p),
      )
    )
      throw new Error("多段线顶点无效");
    const closed = entity.shape === true;
    const hasWidth = vertices.some(
      /** 判断任一顶点是否指定了非零起止宽度。 */
      (p) =>
        (p.startWidth ?? entity.width ?? entity.defaultStartWidth ?? 0) > 0 ||
        (p.endWidth ?? entity.width ?? entity.defaultEndWidth ?? 0) > 0,
    );
    if (!hasWidth) {
      this.addStrokePath(
        parent,
        entity,
        this.getPolylinePath(vertices, closed),
        strokeWidth,
      );
      return;
    }
    const widths = vertices.flatMap(
      /** 展开各顶点的起止宽度，补齐实体级默认值。 */
      (p) => [
        p.startWidth ?? entity.width ?? entity.defaultStartWidth ?? 0,
        p.endWidth ??
          entity.width ??
          entity.defaultEndWidth ??
          p.startWidth ??
          0,
      ],
    );
    if (
      widths[0] > 0 &&
      widths.every(
        /** 判断所有起止宽度是否相同，以选择固定宽度绘制。 */
        (w) => Math.abs(w - widths[0]) < 1e-9,
      )
    ) {
      parent.add(
        new Path({
          path: this.getPolylinePath(vertices, closed),
          ...this.getStrokeStyle(entity, strokeWidth),
          strokeWidth: widths[0],
          strokeScaleFixed: false,
          fill: undefined,
        }),
      );
      return;
    }
    this.noteApproximation("POLYLINE_VARIABLE_WIDTH_JOINS");
    for (let i = 0; i < vertices.length - (closed ? 0 : 1); i++) {
      const a = vertices[i],
        b = vertices[(i + 1) % vertices.length];
      const startWidth = Math.max(
        0,
        a.startWidth ?? entity.width ?? entity.defaultStartWidth ?? 0,
      );
      const endWidth = Math.max(
        0,
        a.endWidth ?? entity.width ?? entity.defaultEndWidth ?? startWidth,
      );
      const center = polylinePoints([a, b]);
      if (!startWidth && !endWidth) {
        this.addStrokePath(parent, entity, pointsPath(center), strokeWidth);
        continue;
      }
      const left: Point[] = [],
        right: Point[] = [];
      for (let j = 0; j < center.length; j++) {
        const prev = center[Math.max(0, j - 1)],
          next = center[Math.min(center.length - 1, j + 1)];
        const length = Math.hypot(next.x - prev.x, next.y - prev.y);
        if (length < 1e-12) continue;
        const half =
          (startWidth + ((endWidth - startWidth) * j) / (center.length - 1)) /
          2;
        const x = (-(next.y - prev.y) / length) * half,
          y = ((next.x - prev.x) / length) * half;
        left.push({ x: center[j].x + x, y: center[j].y + y });
        right.push({ x: center[j].x - x, y: center[j].y - y });
      }
      const path = pointsPath([...left, ...right.reverse()], true);
      if (path)
        parent.add(new Path({ path, fill: this.getEntityColor(entity) }));
    }
  }

  /** 根据引线首段的方向和箭头尺寸绘制实心箭头。 */
  private drawLeaderArrow(
    parent: Group | Leafer,
    entity: DxfEntityBase,
    vertices: DxfVertex[],
    size: number,
  ) {
    if (vertices.length < 2 || !(size > 0)) return;
    const tip = canvasPoint(vertices[0]),
      next = canvasPoint(vertices[1]);
    const length = Math.hypot(next.x - tip.x, next.y - tip.y);
    if (!(length > 0)) return;
    size = Math.min(size, length);
    const ux = (next.x - tip.x) / length,
      uy = (next.y - tip.y) / length;
    const base = { x: tip.x + ux * size, y: tip.y + uy * size };
    parent.add(
      new Path({
        path: pointsPath(
          [
            tip,
            { x: base.x - (uy * size) / 6, y: base.y + (ux * size) / 6 },
            { x: base.x + (uy * size) / 6, y: base.y - (ux * size) / 6 },
          ],
          true,
        ),
        fill: this.getEntityColor(entity),
      }),
    );
  }

  /** 将填充边界转换为闭合轮廓，剔除退化轮廓并应用岛屿规则。 */
  private getHatchLoops(entity: DxfHatchEntity) {
    const loops = entity.boundaryPaths
      .flatMap(
        /** 将一条填充边界展开为多段线轮廓或连接后的边轮廓。 */
        (boundary) => {
          if (boundary.polylineVertices?.length)
            return [polylinePoints(boundary.polylineVertices, true)];
          return joinEdges(
            (boundary.edges ?? []).map(
              /** 按边类型生成直线、圆弧、椭圆弧或样条采样点。 */
              (edge) => {
                if (edge.type === "line")
                  return [canvasPoint(edge.start), canvasPoint(edge.end)];
                if (edge.type === "arc") {
                  const unit = edge.ccw ? DEG : -DEG;
                  return arcPoints(
                    edge.center,
                    edge.radius,
                    edge.startAngle * unit,
                    edge.endAngle * unit,
                    edge.ccw,
                  );
                }
                if (edge.type === "ellipse") {
                  const unit = edge.ccw ? DEG : -DEG;
                  return ellipsePoints(
                    edge.center,
                    edge.majorAxisEndPoint,
                    edge.axisRatio,
                    edge.startAngle * unit,
                    edge.endAngle * unit,
                    edge.ccw,
                  );
                }
                return splinePoints(
                  edge.controlPoints,
                  edge.degree,
                  edge.knots,
                  edge.weights,
                );
              },
            ),
          );
        },
      )
      .filter(
        /** 剔除顶点不足或面积接近零的填充轮廓。 */
        (loop) => loop.length >= 3 && Math.abs(signedArea(loop)) > 1e-10,
      );
    return loops.filter(
      /** 计算轮廓嵌套深度，按填充岛屿模式决定是否保留。 */
      (loop) => {
        const area = Math.abs(signedArea(loop));
        const depth = loops.filter(
          /** 查找面积更大且包含当前轮廓的外层轮廓。 */
          (other) =>
            other !== loop &&
            Math.abs(signedArea(other)) > area &&
            containsPoint(other, loop[0]),
        ).length;
        return entity.style === 2
          ? depth === 0
          : entity.style === 1
            ? depth <= 1
            : true;
      },
    );
  }

  /** 按闭合轮廓和孔洞绘制实心填充，或裁剪显式图案线。 */
  private drawHatch(
    parent: Group | Leafer,
    entity: DxfHatchEntity,
    strokeWidth: number,
  ) {
    const loops = this.getHatchLoops(entity);
    const path = loops
      .map(
        /** 将每个有效轮廓转换为闭合填充路径。 */
        (loop) => pointsPath(loop, true),
      )
      .join(" ");
    if (!path) {
      this.noteSkipped("invalidHatchBoundary");
      return;
    }

    const color = this.getEntityColor(entity);
    if (entity.solid) {
      parent.add(new Path({ path, fill: color, windingRule: "evenodd" }));
    } else {
      if (!entity.patternLines?.length) {
        this.renderReport.unsupported.HATCH =
          (this.renderReport.unsupported.HATCH ?? 0) + 1;
        this.addStrokePath(parent, entity, path, strokeWidth);
        return;
      }
      const points = loops.flat();
      /** 计算二维向量叉积，用于图案线投影和边界求交。 */
      const cross = (a: Point, b: Point) => a.x * b.y - a.y * b.x;
      let lineCount = 0;
      for (const pattern of entity.patternLines) {
        // DXF 中显式 patternLines 已包含旋转、缩放，不能再乘 patternScale。
        const angle = pattern.angle * DEG;
        const direction = { x: Math.cos(angle), y: -Math.sin(angle) };
        const offset = canvasPoint(pattern.offset),
          base = canvasPoint(pattern.basePoint);
        const step = cross(direction, offset);
        if (Math.abs(step) < 1e-10) continue;
        const projections = points.map(
          /** 将边界点投影到图案线序号方向，确定需生成的线范围。 */
          (p) => cross(direction, { x: p.x - base.x, y: p.y - base.y }) / step,
        );
        const first = Math.floor(Math.min(...projections)),
          last = Math.ceil(Math.max(...projections));
        for (let index = first; index <= last; index++) {
          if (++lineCount > 4000)
            throw new Error("填充图案过密，已限制为 4000 条线");
          const origin = {
            x: base.x + index * offset.x,
            y: base.y + index * offset.y,
          };
          const hits: number[] = [];
          for (const loop of loops)
            for (let i = 0; i < loop.length; i++) {
              const a = loop[i],
                b = loop[(i + 1) % loop.length];
              const edge = { x: b.x - a.x, y: b.y - a.y };
              const denominator = cross(direction, edge);
              if (Math.abs(denominator) < 1e-12) continue;
              const relative = { x: a.x - origin.x, y: a.y - origin.y };
              const t = cross(relative, edge) / denominator,
                u = cross(relative, direction) / denominator;
              if (u >= 0 && u < 1) hits.push(t);
            }
          hits.sort(
            /** 按沿线距离排序交点，便于逐段判断填充区域。 */
            (a, b) => a - b,
          );
          for (let i = 0; i + 1 < hits.length; i++) {
            const from = hits[i],
              to = hits[i + 1];
            if (to - from < 1e-8) continue;
            const middle = {
              x: origin.x + (direction.x * (from + to)) / 2,
              y: origin.y + (direction.y * (from + to)) / 2,
            };
            if (
              loops.filter(
                /** 统计包含线段中点的轮廓，以奇偶规则排除孔洞。 */
                (loop) => containsPoint(loop, middle),
              ).length %
                2 ===
              0
            )
              continue;
            parent.add(
              new Path({
                path: pointsPath([
                  {
                    x: origin.x + direction.x * from,
                    y: origin.y + direction.y * from,
                  },
                  {
                    x: origin.x + direction.x * to,
                    y: origin.y + direction.y * to,
                  },
                ]),
                ...this.getStrokeStyle(entity, strokeWidth),
                dashPattern: dashPattern(pattern.dashes, 1),
                dashOffset: from,
                strokeCap: "round",
              }),
            );
          }
        }
      }
    }
  }

  /** 读取 MTEXT 正文前的格式控制符，提取高度、宽度、颜色和倾斜等配置。 */
  private getMTextFormat(text: string, height: number) {
    const result = {
      height,
      width: 1,
      hasWidth: false,
      relativeWidth: false,
      bodyStart: text.length,
      tracking: 1,
      color: undefined as number | undefined,
      trueColor: undefined as number | undefined,
      oblique: 0,
      under: false,
    };
    // 只把正文前的格式作用于整段，避免把中途的局部格式错误地套到所有文字。
    for (let i = 0; i < text.length;) {
      if (text[i] === "{" || text[i] === "}") {
        i++;
        continue;
      }
      if (text[i] !== "\\") {
        result.bodyStart = i;
        break;
      }
      const command = text[i + 1];
      if (command === "L" || command === "l") {
        result.under = command === "L";
        i += 2;
        continue;
      }
      if (!"AaCcFfHhQqTtWwp".includes(command)) {
        result.bodyStart = i;
        break;
      }
      const end = text.indexOf(";", i + 2);
      if (end < 0) break;
      const value = text.slice(i + 2, end),
        number = parseFloat(value);
      if (Number.isFinite(number)) {
        if (command === "H" && number > 0)
          result.height = /x$/i.test(value) ? height * number : number;
        if (command === "W" && number > 0) {
          result.width = number;
          result.hasWidth = true;
          result.relativeWidth = /x$/i.test(value);
        }
        if (command === "T" && number > 0) result.tracking = number;
        if (command === "Q") result.oblique = number;
        if (command === "C") result.color = number;
        if (command === "c") result.trueColor = number;
      }
      i = end + 1;
    }
    return result;
  }

  /** 统一绘制文字及属性，处理字体、字宽、锚点、旋转、镜像和倾斜。 */
  private drawText(
    parent: Group | Leafer,
    entity: DxfTextEntity | DxfAttdefEntity | DxfAttribEntity,
  ) {
    const isMtext = entity.type === "MTEXT";
    const rawText = entity.text ?? "";
    const text = this.cleanDxfText(rawText, isMtext);
    if (!text) return;

    const style = Object.values(
      this.dxfObject?.tables?.style?.styles ?? {},
    ).find(
      /** 忽略大小写查找文字使用的样式定义。 */
      (item) => item.name.toLowerCase() === entity.textStyle?.toLowerCase(),
    );
    let fontSize =
      entity.textHeight ??
      (isMtext ? entity.height : undefined) ??
      style?.fixedHeight ??
      0;
    if (!Number.isFinite(fontSize) || fontSize <= 0) return;
    const format = this.getMTextFormat(isMtext ? rawText : "", fontSize);
    if (isMtext) fontSize = format.height;
    if (isMtext && /\\[fFCHWTQ]/.test(rawText.slice(format.bodyStart)))
      this.noteApproximation("MTEXT_INLINE_RUNS");
    if (isMtext && format.tracking !== 1)
      this.noteApproximation("MTEXT_TRACKING");

    let horizontal: "left" | "center" | "right" = "left";
    let vertical: "top" | "middle" | "bottom" | "baseline" = isMtext
      ? "top"
      : "baseline";
    let position = entity.startPoint;
    let rotation = entity.rotation ?? 0;
    let scaleX = isTextEntity(entity)
      ? (entity.xScale ?? style?.widthFactor ?? 1)
      : (entity.scale ?? style?.widthFactor ?? 1);
    let scaleY = 1;
    let halign = 0;
    let valign = 0;

    if (isMtext) {
      const attachment =
        Math.max(1, Math.min(9, entity.attachmentPoint ?? 1)) - 1;
      horizontal = (["left", "center", "right"] as const)[attachment % 3];
      vertical = (["top", "middle", "bottom"] as const)[
        Math.floor(attachment / 3)
      ];
      position = entity.position;
      // MTEXT 的组码 50 是弧度，TEXT/ATTRIB 的组码 50 是角度。
      const direction = entity.directionVector;
      rotation =
        direction && Math.hypot(direction.x, direction.y) > 0
          ? (Math.atan2(direction.y, direction.x) * 180) / Math.PI
          : (rotation * 180) / Math.PI;
      // MTEXT 的组码 41 是排版框宽度，不是字宽缩放。
      scaleX = format.hasWidth
        ? format.width * (format.relativeWidth ? (style?.widthFactor ?? 1) : 1)
        : (style?.widthFactor ?? 1);
    } else {
      halign = isTextEntity(entity)
        ? (entity.halign ?? 0)
        : (entity.horizontalJustification ?? 0);
      valign = isTextEntity(entity)
        ? (entity.valign ?? 0)
        : (entity.verticalJustification ?? 0);
      if (halign !== 0 || valign !== 0)
        position = entity.endPoint ?? entity.startPoint;
      horizontal =
        halign === 1 || halign === 4
          ? "center"
          : halign === 2
            ? "right"
            : "left";
      vertical =
        halign === 4 && valign === 0
          ? "middle"
          : valign === 1
            ? "bottom"
            : valign === 2
              ? "middle"
              : valign === 3
                ? "top"
                : "baseline";
    }
    if (!position) return;
    if (!finitePoint(position)) throw new Error("文字定位点无效");

    // 保留图纸指定的 TTF 字体；SHX 需要回退到浏览器字体。
    const inlineFont = isMtext ? /\\[fF]([^;|]+)([^;]*);/.exec(rawText) : null;
    const fontName = this.normalizeFontName(inlineFont?.[1] ?? style?.fontFile);
    if (/\.shx$/i.test(fontName) || /^(txt|simplex|complex)$/i.test(fontName))
      this.noteApproximation("SHX_FONT");
    const loadedFamily = this.fontFamilies.get(fontName.toLowerCase());
    const fontFamily = loadedFamily
      ? `"${loadedFamily}", ${TEXT_FONT_FAMILY}`
      : fontName &&
          !/\.shx$/i.test(fontName) &&
          !/^(txt|simplex|complex)$/i.test(fontName)
        ? `"${fontName.replace(/\.(ttf|otf)$/i, "").replace(/["\\]/g, "")}", ${TEXT_FONT_FAMILY}`
        : TEXT_FONT_FAMILY;
    const lineHeight =
      fontSize * 1.5 * (isMtext ? (entity.lineSpacingFactor ?? 1) : 1);
    const textNode = new Text({
      text,
      fontSize,
      fontFamily,
      fontWeight: inlineFont
        ? /\|b1(?:\||$)/i.test(inlineFont[2])
          ? "bold"
          : "normal"
        : style?.bold
          ? "bold"
          : "normal",
      italic: inlineFont
        ? /\|i1(?:\||$)/i.test(inlineFont[2])
        : (style?.italic ?? false),
      fill:
        format.trueColor != null
          ? this.rgbToHex(format.trueColor)
          : format.color != null
            ? this.rgbToHex(
                this.resolveDrawingStyle({
                  layer: entity.layer,
                  colorIndex: format.color,
                }).color,
              )
            : this.getEntityColor(entity),
      lineHeight,
      letterSpacing: (format.tracking - 1) * fontSize,
      textDecoration: format.under ? "under" : "none",
      textAlign: horizontal,
      // 单行交给 Leafer 按实时行宽对齐，字宽更新后仍保持锚点。
      // MTEXT 则在固定排版框中对齐各行，再整体偏移到 attachmentPoint。
      autoSizeAlign: !isMtext,
      textWrap: isMtext ? "break" : "none",
      ...(!isMtext ? { height: lineHeight } : {}),
      ...(isMtext && entity.width && entity.width > 0
        ? { width: entity.width / scaleX }
        : {}),
    });
    // 使用 Leafer 排版后的宽高，包含 MTEXT 换行和字体带来的实际尺寸。
    const bounds = textNode.getBounds("box", "inner");
    const baseline =
      textNode.textDrawData.rows[0]?.y ?? (lineHeight + fontSize * 0.7) / 2;
    // 单行 CAD 文字的对齐参考是字高/基线/下伸部，不包括排版行距。
    // MTEXT 的 attachmentPoint 仍然相对于整个多行排版框。
    let capHeight = fontSize * 0.7;
    let descent = fontSize * 0.2;
    let textAscent = capHeight;
    let textDescent = descent;
    if (!isMtext && vertical !== "baseline") {
      this.textMeasureContext ??=
        document.createElement("canvas").getContext("2d") ?? undefined;
      const context = this.textMeasureContext;
      if (context) {
        context.font = textNode.textDrawData.font;
        context.textBaseline = "alphabetic";
        const cap = context.measureText("H");
        const descender = context.measureText("p");
        const content = context.measureText(text);
        if (Number.isFinite(cap.actualBoundingBoxAscent))
          capHeight = cap.actualBoundingBoxAscent;
        if (Number.isFinite(descender.actualBoundingBoxDescent))
          descent = descender.actualBoundingBoxDescent;
        textAscent = Number.isFinite(content.actualBoundingBoxAscent)
          ? content.actualBoundingBoxAscent
          : capHeight;
        textDescent = Number.isFinite(content.actualBoundingBoxDescent)
          ? content.actualBoundingBoxDescent
          : descent;
      }
    }

    // Aligned/Fit 由两个对齐点决定方向与宽度，Aligned 还要同比缩放字高。
    if (
      !isMtext &&
      valign === 0 &&
      (halign === 3 || halign === 5) &&
      entity.startPoint &&
      entity.endPoint
    ) {
      const dx = entity.endPoint.x - entity.startPoint.x;
      const dy = entity.endPoint.y - entity.startPoint.y;
      const distance = Math.hypot(dx, dy);
      if (distance > 0 && bounds.width > 0) {
        position = entity.startPoint;
        rotation = (Math.atan2(dy, dx) * 180) / Math.PI;
        if (halign === 3)
          scaleY = distance / (bounds.width * Math.abs(scaleX || 1));
        scaleX = distance / bounds.width;
      }
    }
    if (!isMtext) {
      if ((entity as RenderMetadata).backwards) scaleX = -scaleX;
      if ((entity as RenderMetadata).mirrored) scaleY = -scaleY;
    }

    const offsetX =
      horizontal === "center"
        ? bounds.width / 2
        : horizontal === "right"
          ? bounds.width
          : 0;
    const offsetY = isMtext
      ? vertical === "top"
        ? 0
        : vertical === "middle"
          ? bounds.height / 2
          : bounds.height
      : vertical === "top"
        ? baseline - capHeight
        : vertical === "bottom"
          ? baseline + descent
          : vertical === "middle"
            ? halign === 4 && valign === 0
              ? baseline + (textDescent - textAscent) / 2
              : baseline - capHeight / 2
            : baseline;
    textNode.x = isMtext ? -offsetX : 0;
    textNode.y = -offsetY;
    // 对齐偏移放在局部坐标中，使缩放、镜像、旋转始终围绕 CAD 对齐点进行。
    const anchor = new Group({
      x: position.x,
      y: -position.y,
      rotation: -rotation,
      scaleX,
      scaleY,
      skewX: isMtext
        ? -format.oblique
        : -((entity as RenderMetadata).obliqueAngle ?? 0),
    });
    anchor.add(textNode);
    parent.add(anchor);
  }

  /** 逐个解析 DXF 文字转义和控制符，保留正文、空白与换行。 */
  private cleanDxfText(text: string, isMtext = true) {
    let result = "";
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      if (char === "%" && text[i + 1] === "%") {
        const match = /^(\d{3}|[dDcCpPuUoOkK%])/.exec(text.slice(i + 2));
        if (match) {
          const value = match[1];
          result += /^\d{3}$/.test(value)
            ? String.fromCharCode(Number(value))
            : (
                {
                  d: "°",
                  c: "Ø",
                  p: "±",
                  u: "",
                  o: "",
                  k: "",
                  "%": "%",
                } as Record<string, string>
              )[value.toLowerCase()];
          i += value.length + 1;
          continue;
        }
      }
      if (char === "\\") {
        const unicode = /^\\U\+([0-9a-fA-F]{4})/.exec(text.slice(i));
        if (unicode) {
          result += String.fromCharCode(parseInt(unicode[1], 16));
          i += unicode[0].length - 1;
          continue;
        }
      }
      if (!isMtext) {
        result += char;
        continue;
      }
      if (char === "{" || char === "}") continue;
      if (char !== "\\" || i + 1 === text.length) {
        result += char;
        continue;
      }
      const command = text[++i];
      if (command === "\\" || command === "{" || command === "}")
        result += command;
      else if (command === "P" || command === "N") result += "\n";
      else if (command === "~") result += "\u00a0";
      else if ("LlOoKk".includes(command)) continue;
      else if (command === "S" || "AaCcFfHhQqTtWwp".includes(command)) {
        const end = text.indexOf(";", i + 1);
        if (end === -1) {
          result += `\\${command}`;
          continue;
        }
        if (command === "S") {
          result += text
            .slice(i + 1, end)
            .replace(/[#/]/g, "/")
            .replace(/\^\s?/g, " ");
        }
        i = end;
      } else result += `\\${command}`;
    }
    return result;
  }

  /** 校验路径坐标后，按实体样式向容器添加无填充的描边路径。 */
  private addStrokePath(
    parent: Group | Leafer,
    entity: DxfEntityBase,
    path: string,
    strokeWidth: number,
  ) {
    if (!path) return;
    if (/NaN|Infinity|undefined/.test(path))
      throw new Error("路径包含无效坐标");
    parent.add(
      new Path({
        path,
        ...this.getStrokeStyle(entity, strokeWidth),
        fill: undefined,
      }),
    );
  }

  /** 将多段线顶点及 bulge 圆弧转换为路径，按需闭合。 */
  private getPolylinePath(vertices: DxfVertex[], closed: boolean) {
    if (!vertices?.length) return "";

    const first = vertices[0];
    let path = `M ${first.x} ${-first.y}`;
    const segmentCount = closed ? vertices.length : vertices.length - 1;

    for (let i = 0; i < segmentCount; i++) {
      const start = vertices[i];
      const end = vertices[(i + 1) % vertices.length];
      const bulge = start.bulge ?? 0;
      if (bulge !== 0) {
        path += this.getBulgeArcPath(start, end, bulge);
      } else {
        path += ` L ${end.x} ${-end.y}`;
      }
    }

    return closed ? `${path} Z` : path;
  }

  /** 由弦端点和凸度计算圆弧路径，转换画布坐标下的扫掠方向。 */
  private getBulgeArcPath(start: DxfVertex, end: DxfVertex, bulge: number) {
    const startX = start.x;
    const startY = -start.y;
    const endX = end.x;
    const endY = -end.y;
    const angle = 4 * Math.atan(bulge);
    const chord = Math.hypot(endX - startX, endY - startY);
    if (chord === 0) return "";

    const radius = Math.abs(chord / (2 * Math.sin(angle / 2)));
    if (!Number.isFinite(radius)) return ` L ${endX} ${endY}`;

    const largeArc = Math.abs(angle) > Math.PI ? 1 : 0;
    // DXF 逆时针圆弧在 Y 轴翻转后的画布中对应 sweep = 0
    const sweep = bulge > 0 ? 0 : 1;
    return ` A ${radius} ${radius} 0 ${largeArc} ${sweep} ${endX} ${endY}`;
  }

  /** 将 DXF 弧度角圆弧转换为路径，整圆使用闭合采样路径。 */
  private getArcPath(
    center: DxfVertex,
    radius: number,
    startAngle: number,
    endAngle: number,
  ) {
    const span = sweep(startAngle, endAngle);
    if (!Number.isFinite(radius) || radius <= 0 || !span) return "";
    if (span >= Math.PI * 2 - 1e-9)
      return pointsPath(arcPoints(center, radius, startAngle, endAngle), true);

    const startX = center.x + radius * Math.cos(startAngle);
    const startY = -center.y - radius * Math.sin(startAngle);
    const endX = center.x + radius * Math.cos(endAngle);
    const endY = -center.y - radius * Math.sin(endAngle);
    const largeArc = span > Math.PI ? 1 : 0;

    return `M ${startX} ${startY} A ${radius} ${radius} 0 ${largeArc} 0 ${endX} ${endY}`;
  }

  /** 用 WCS 长轴和法向量计算椭圆路径，整椭圆时闭合。 */
  private getEllipsePath(entity: DxfEllipseEntity) {
    const span = sweep(entity.startAngle, entity.endAngle);
    return pointsPath(
      ellipsePoints(
        entity.center,
        entity.majorAxisEndPoint,
        entity.axisRatio,
        entity.startAngle,
        entity.endAngle,
        true,
        entity.extrusionDirection,
      ),
      Math.abs(span) >= Math.PI * 2 - 1e-6,
    );
  }

  /** 忽略名称大小写查找图层，未指定名称时查询图层 0。 */
  private getLayer(name?: string) {
    return Object.values(this.dxfObject?.tables?.layer?.layers ?? {}).find(
      /** 忽略大小写匹配指定图层名称。 */
      (layer) => layer.name.toLowerCase() === (name ?? "0").toLowerCase(),
    );
  }

  /** 判断实体图层是否关闭或冻结，锁定图层仍视为可见。 */
  private isLayerHidden(entity: DxfEntityBase) {
    const layer = this.getLayer(entity.layer);
    return layer != null && (layer.visible === false || layer.frozen === true);
  }

  /** 解析实体最终继承颜色，转换为 CSS 十六进制颜色。 */
  private getEntityColor(entity: DxfEntityBase) {
    return this.rgbToHex(this.resolveDrawingStyle(entity).color);
  }

  /** 将整数颜色限制在 RGB 范围，转换为六位十六进制字符串。 */
  private rgbToHex(value: number) {
    return `#${(value & 0xffffff).toString(16).padStart(6, "0")}`;
  }
}
