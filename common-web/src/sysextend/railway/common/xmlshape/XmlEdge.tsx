import type { XmlArc } from "./XmlArc";
import type { XmlLine } from "./XmlLine";

export class XmlEdge {

  EdgeID: number;

  Line: XmlLine | XmlLine[];

  Arc: XmlArc | XmlArc[];

  constructor(EdgeID: number, Line: XmlLine | XmlLine[], Arc: XmlArc | XmlArc[]) {
    this.EdgeID = EdgeID;
    this.Line = Line;
    this.Arc = Arc;
  }
}