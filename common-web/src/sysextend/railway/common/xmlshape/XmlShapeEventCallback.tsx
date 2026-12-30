import type { UI, PointerEvent } from "leafer-ui";
import type { XmlShapeDrawer } from "./XmlShapeDrawer";
import type { ShapeEventType } from "../shape/ShapeEventType";
import type { XmlLine } from "./XmlLine";
import type { XmlArc } from "./XmlArc";

export type XmlShapeEventCallback = (
  name?: string,
  event?: PointerEvent,
  xmlShapeDrawer?: XmlShapeDrawer,
  eventType?: ShapeEventType,
  ui?: UI,
  xmlObject?: XmlLine | XmlArc,
) => void;
