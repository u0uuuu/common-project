import { useRef, useState } from "react";
import { useWebSocket } from "ahooks";
import { CmdType } from "../CmdType/CmdType";
import type { RailTrackState } from "../RailTrack/RailTrackState";
import type { RailSwitchState } from "../RailSwitch/RailSwitchState";
import type { RailSignalState } from "../RailSignal/RailSignalState";
import type { RailHumpSignalState } from "../RailHumpSignal/RailHumpSignalState";
import type { RailRetarderState } from "../RailRetarder/RailRetarderState";
import type { RailPedalState } from "../RailPedal/RailPedalState";
import type { CommMessage } from "../../../common/Socket/CommMessage";
import type { TBZKIIRailMapFunc } from "../Component/Comp/TBZKIIRailMap";

export const useTBZKIIMain = (
  url: string,
  _title: string = "站场图 | TBZKII型驼峰系统 —— XXX站下行",
  _modelSpeed: string = "1",
  _controlMap: boolean = true,
) => {
  const [railTrackStates, setRailTrackStates] = useState<RailTrackState[]>([]);
  const [railSwitchStates, setRailSwitchStates] = useState<RailSwitchState[]>(
    [],
  );
  const [railSignalStates, setRailSignalStates] = useState<RailSignalState[]>(
    [],
  );
  const [railHumpSignalStates, setRailHumpSignalStates] = useState<
    RailHumpSignalState[]
  >([]);
  const [railRetarderStates, setRailRetarderStates] = useState<
    RailRetarderState[]
  >([]);
  const [railPedalStates, setRailPedalStates] = useState<RailPedalState[]>([]);

  const [title, setTitle] = useState(_title);
  const [modelSpeed, setModelSpeed] = useState(_modelSpeed);
  const [controlMap, setControlMap] = useState(_controlMap);

  const railMapRef = useRef<TBZKIIRailMapFunc>(null);

  const railMapSocket = useWebSocket(url, {
    onMessage: (message) => {
      const msg: CommMessage = JSON.parse(message.data);
      if (msg.type == CmdType.RailTrackState) {
        //轨道状态
        const railTrackStates: RailTrackState[] = JSON.parse(
          msg.content,
        ) as RailTrackState[];
        setRailTrackStates(railTrackStates);
      } else if (msg.type == CmdType.RailSwitchState) {
        //道岔状态
        const railSwitchStates: RailSwitchState[] = JSON.parse(
          msg.content,
        ) as RailSwitchState[];
        setRailSwitchStates(railSwitchStates);
      } else if (msg.type == CmdType.RailSignalState) {
        //信号机状态
        const railSignalStates: RailSignalState[] = JSON.parse(
          msg.content,
        ) as RailSignalState[];
        setRailSignalStates(railSignalStates);
      } else if (msg.type == CmdType.RailHumpSignalState) {
        //驼峰信号机状态
        const railHumpSignalStates: RailHumpSignalState[] = JSON.parse(
          msg.content,
        ) as RailHumpSignalState[];
        setRailHumpSignalStates(railHumpSignalStates);
      } else if (msg.type == CmdType.RailRetarderState) {
        //减速器状态
        const railRetarderStates: RailRetarderState[] = JSON.parse(
          msg.content,
        ) as RailRetarderState[];
        setRailRetarderStates(railRetarderStates);
      } else if (msg.type == CmdType.RailPedalState) {
        //踏板状态
        const railPedalStates: RailPedalState[] = JSON.parse(
          msg.content,
        ) as RailPedalState[];
        setRailPedalStates(railPedalStates);
      }
    },

    reconnectInterval: 1000,
    reconnectLimit: 1,
  });

  return {
    railTrackStates,
    railSwitchStates,
    railSignalStates,
    railHumpSignalStates,
    railRetarderStates,
    railPedalStates,
    railMapSocket,
    title,
    setTitle,
    modelSpeed,
    setModelSpeed,
    controlMap,
    setControlMap,
    railMapRef,
  };
};
