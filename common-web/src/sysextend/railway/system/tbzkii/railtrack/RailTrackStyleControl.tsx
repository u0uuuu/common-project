import type { RailTrackState } from "./RailTrackState";
import type { ShapeDrawer } from "../../../common/shape/ShapeDrawer";
import { RailMapNameUtils } from "../../../common/RailMap/RailMapNameUtils";
import { RailMapShapeType } from "../RailMap/RailMapShapeType";

export class RailTrackStyleControl {
  private shapeDrawer: ShapeDrawer;

  constructor(shapeDrawer: ShapeDrawer) {
    this.shapeDrawer = shapeDrawer;
  }

  public setStyles(railTrackStates: RailTrackState[]) {
    for (const railTrackState of railTrackStates) {
      this.setStyle(railTrackState);
    }
  }

  public setStyle(railTrackState: RailTrackState) {
    const fullName = RailMapNameUtils.getFullName(
      RailMapShapeType.RailTrack,
      railTrackState.name,
    );

    const trackUi = this.shapeDrawer.getUiElement(fullName);
    if (trackUi == null) {
      return;
    }

    if (railTrackState.carCount == 0) {
      trackUi.set({
        stroke: "silver",
      });
    } else if (railTrackState.carCount > 0) {
      trackUi.set({
        stroke: "red",
      });
    }
  }
}
