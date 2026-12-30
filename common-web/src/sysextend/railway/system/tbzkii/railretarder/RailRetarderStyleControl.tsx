import type { RailRetarderState } from "./RailRetarderState";
import type { ShapeDrawer } from "../../../common/shape/ShapeDrawer";

export class RailRetarderStyleControl {
  private shapeDrawer: ShapeDrawer;

  constructor(shapeDrawer: ShapeDrawer) {
    this.shapeDrawer = shapeDrawer;
  }

  public setStyles(railRetarderStates: RailRetarderState[]) {
    for (const railRetarderState of railRetarderStates) {
      this.setStyle(railRetarderState);
    }
  }

  public setStyle(railRetarderState: RailRetarderState) {
    const retarderUi = this.shapeDrawer.getUiElement(railRetarderState.name);
    if (retarderUi == null) {
      return;
    }
  }
}
