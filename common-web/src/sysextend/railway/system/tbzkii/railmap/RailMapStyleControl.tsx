import { RailHumpSignalStyleControl } from "../RailHumpSignal/RailHumpSignalStyleControl";
import { RailPedalStyleControl } from "../RailPedal/RailPedalStyleControl";
import { RailRetarderStyleControl } from "../RailRetarder/RailRetarderStyleControl";
import { RailSignalStyleControl } from "../RailSignal/RailSignalStyleControl";
import { RailSwitchStyleControl } from "../RailSwitch/RailSwitchStyleControl";
import { RailTrackStyleControl } from "../RailTrack/RailTrackStyleControl";
import { ShapeDrawer } from "../../../common/shape/ShapeDrawer";

export class RailMapStyleControl {
  public track: RailTrackStyleControl;
  public switch: RailSwitchStyleControl;
  public signal: RailSignalStyleControl;
  public humpSignal: RailHumpSignalStyleControl;
  public retarder: RailRetarderStyleControl;
  public pedal: RailPedalStyleControl;

  constructor(shapeDrawer: ShapeDrawer) {
    this.track = new RailTrackStyleControl(shapeDrawer);
    this.switch = new RailSwitchStyleControl(shapeDrawer);
    this.signal = new RailSignalStyleControl(shapeDrawer);
    this.humpSignal = new RailHumpSignalStyleControl(shapeDrawer);
    this.retarder = new RailRetarderStyleControl(shapeDrawer);
    this.pedal = new RailPedalStyleControl(shapeDrawer);
  }
}
