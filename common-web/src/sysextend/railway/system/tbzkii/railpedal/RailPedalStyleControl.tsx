import type { RailPedalState } from "./RailPedalState";
import type { ShapeDrawer } from "../../../common/shape/ShapeDrawer";

export class RailPedalStyleControl {
  private shapeDrawer: ShapeDrawer;

  constructor(shapeDrawer: ShapeDrawer) {
    this.shapeDrawer = shapeDrawer;
  }

  public setStyles(railPedalStates: RailPedalState[]) {
    for (const railPedalState of railPedalStates) {
      this.setStyle(railPedalState);
    }
  }

  public setStyle(railPedalState: RailPedalState) {
    const pedalUi = this.shapeDrawer.getUiElement(railPedalState.name);
    if (pedalUi == null) {
      return;
    }
  }
}
