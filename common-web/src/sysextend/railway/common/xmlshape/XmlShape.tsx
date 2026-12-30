import type { XmlStationRoutes } from "./XmlStationRoute";

export class XmlShape {
  StationRoutes: XmlStationRoutes;

  constructor(StationRoutes: XmlStationRoutes) {
    this.StationRoutes = StationRoutes;
  }
}