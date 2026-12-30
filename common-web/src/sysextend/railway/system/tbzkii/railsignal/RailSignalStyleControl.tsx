import type { RailSignalState } from "./RailSignalState";
import type { ShapeDrawer } from "../../../common/shape/ShapeDrawer";

export class RailSignalStyleControl {
  private shapeDrawer: ShapeDrawer;

  constructor(shapeDrawer: ShapeDrawer) {
    this.shapeDrawer = shapeDrawer;
  }

  public setStyles(railSignalStates: RailSignalState[]) {
    for (const railSignalState of railSignalStates) {
      this.setStyle(railSignalState);
    }
  }

  public setStyle(railSignalState: RailSignalState) {
    const signalUi = this.shapeDrawer.getUiElement(railSignalState.name);
    if (signalUi == null) {
      return;
    }
  }
}
