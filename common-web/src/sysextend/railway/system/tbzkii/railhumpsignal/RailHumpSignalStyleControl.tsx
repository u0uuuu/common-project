import type { RailHumpSignalState } from "./RailHumpSignalState";
import type { ShapeDrawer } from "../../../common/shape/ShapeDrawer";

export class RailHumpSignalStyleControl {
  private shapeDrawer: ShapeDrawer;

  constructor(shapeDrawer: ShapeDrawer) {
    this.shapeDrawer = shapeDrawer;
  }

  public setStyles(railHumpSignalStates: RailHumpSignalState[]) {
    for (const railHumpSignalState of railHumpSignalStates) {
      this.setStyle(railHumpSignalState);
    }
  }

  public setStyle(railHumpSignalState: RailHumpSignalState) {
    const humpSignalUi = this.shapeDrawer.getUiElement(
      railHumpSignalState.name,
    );
    if (humpSignalUi == null) {
      return;
    }
  }
}
