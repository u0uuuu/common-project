import type { PointerEvent, UI } from "leafer-ui";
import type { ShapeDrawer } from "./ShapeDrawer";
import type { ShapeEventType } from "./ShapeEventType";
import type { Shape } from "./Shape";

export type ShapeEventCallback = (
  name?: string,
  event?: PointerEvent,
  shapeDrawer?: ShapeDrawer,
  eventType?: ShapeEventType,
  ui?: UI,
  shape?: Shape
) => void;