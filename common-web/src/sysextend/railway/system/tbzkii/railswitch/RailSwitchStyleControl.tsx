import type { RailSwitchState } from "./RailSwitchState";
import { RailSwitchStateType } from "./RailSwitchStateType";
import type { ShapeDrawer } from "../../../common/shape/ShapeDrawer";
import { RailMapNameUtils } from "../../../common/RailMap/RailMapNameUtils";
import { RailMapShapeType } from "../RailMap/RailMapShapeType";

export class RailSwitchStyleControl {
  private shapeDrawer: ShapeDrawer;

  constructor(shapeDrawer: ShapeDrawer) {
    this.shapeDrawer = shapeDrawer;
  }

  public setStyles(railSwitchStates: RailSwitchState[]) {
    for (const railSwitchState of railSwitchStates) {
      this.setStyle(railSwitchState);
    }
  }

  public setStyle(railSwitchState: RailSwitchState) {
    const branchFullName = RailMapNameUtils.getFullName(
      RailMapShapeType.RailSwitch,
      railSwitchState.branch,
    );

    const switchName1 = RailMapNameUtils.getFullName(
      RailMapShapeType.RailSwitch,
      railSwitchState.name,
      1,
    );
    const switchName2 = RailMapNameUtils.getFullName(
      RailMapShapeType.RailSwitch,
      railSwitchState.name,
      2,
    );

    const switchUi1 = this.shapeDrawer.getUiElement(switchName1);
    const switchUi2 = this.shapeDrawer.getUiElement(switchName2);

    for (const track of railSwitchState.allTracks) {
      const trackFullName = RailMapNameUtils.getFullName(
        RailMapShapeType.RailTrack,
        track,
      );
      const trackUi = this.shapeDrawer.getUiElement(trackFullName);
      if (trackUi == null) {
        continue;
      }
      trackUi.set({
        stroke: "silver",
      });
    }

    for (const track of railSwitchState.occupiedTracks) {
      const trackFullName = RailMapNameUtils.getFullName(
        RailMapShapeType.RailTrack,
        track,
      );
      const trackUi = this.shapeDrawer.getUiElement(trackFullName);
      if (trackUi == null) {
        continue;
      }
      trackUi.set({
        stroke: "red",
      });
    }

    if (branchFullName == switchName1) {
      if (railSwitchState.state == RailSwitchStateType.NORMAL) {
        switchUi1?.set({
          stroke: "silver",
          visible: true,
        });
      } else if (railSwitchState.state == RailSwitchStateType.OCCUPIED) {
        switchUi1?.set({
          stroke: "red",
          visible: true,
        });
      }

      switchUi2?.set({
        visible: false,
      });
    } else if (branchFullName == switchName2) {
      switchUi1?.set({
        visible: false,
      });

      if (railSwitchState.state == RailSwitchStateType.NORMAL) {
        switchUi2?.set({
          stroke: "silver",
          visible: true,
        });
      } else if (railSwitchState.state == RailSwitchStateType.OCCUPIED) {
        switchUi2?.set({
          stroke: "red",
          visible: true,
        });
      }
    } else {
      switchUi1?.set({
        visible: false,
      });
      switchUi2?.set({
        visible: false,
      });
    }
  }
}
