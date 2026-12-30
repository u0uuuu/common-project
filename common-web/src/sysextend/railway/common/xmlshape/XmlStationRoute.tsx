import type { XmlEdge } from "./XmlEdge";
import type { XmlSwitch } from "./XmlSwitch";

export class XmlStationRoutes {

  Edge: XmlEdge[];

  Switch: XmlSwitch[];

  constructor(Edge: XmlEdge[], Switch: XmlSwitch[]) {
    this.Edge = Edge;
    this.Switch = Switch;
  }
}