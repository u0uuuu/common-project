import { useEffect } from "react";
import {
  Menu,
  Item,
  type ItemParams,
  Separator,
  Submenu,
} from "react-contexify";

import "react-contexify/dist/ReactContexify.css";

interface ItemProps {
  key: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ItemData = any;

interface MenuProps {
  onSelect?: (menuid: string, action: string) => void;
  curName: string;
}

export function RailRetarderMenu({ onSelect, curName }: MenuProps) {
  useEffect(() => {});

  function handleItemClick(args: ItemParams<ItemProps, ItemData>) {
    const id = args.id;
    onSelect?.("RailRetarderMenu", id || "");
  }

  const parentMenuStyle: React.CSSProperties = {
    fontSize: "14px",
  };

  const SPEED_OPTIONS = [4, 5, 6, 7, 8, 10, 12, 14, 16, 17, 18, 19, 20, 21];

  const filterSpeed = (speed: number) => {
    // 规则1：长度为5 → 隐藏 >= 17
    if (curName?.length === 5 && speed >= 17) return false;

    // 规则2：长度为8 → 隐藏 < 8
    if (curName?.length === 8 && speed < 8) return false;

    return true;
  };

  return (
    <>
      <Menu animation={false} id={"RailRetarderMenu"} style={parentMenuStyle}>
        <Submenu label="人工定速">
          {SPEED_OPTIONS.filter(filterSpeed).map((speed) => (
            <Item key={speed} id={`speed_${speed}`} onClick={handleItemClick}>
              {speed} Km/h
            </Item>
          ))}
        </Submenu>

        <Separator />

        <Item id="auto_speed" onClick={handleItemClick}>
          自动定速
        </Item>

        <Separator />

        <Item id="single_lock" onClick={handleItemClick}>
          单独锁闭
        </Item>

        <Item id="auto_lock" onClick={handleItemClick}>
          自动锁闭
        </Item>

        <Separator />

        <Item id="fault_lock" onClick={handleItemClick}>
          故障封锁
        </Item>

        <Separator />

        <Item id="front_brake" onClick={handleItemClick}>
          前台制动
        </Item>

        <Item id="back_brake" onClick={handleItemClick}>
          后台制动
        </Item>

        <Item id="front_relief" onClick={handleItemClick}>
          前台缓解
        </Item>

        <Item id="back_relief" onClick={handleItemClick}>
          后台缓解
        </Item>

        <Separator />

        <Item id="radar_selfcheck" onClick={handleItemClick}>
          雷达自检
        </Item>

        <Item id="cancel_selfcheck" onClick={handleItemClick}>
          取消自检
        </Item>

        <Separator />

        <Item id="retarder_info" onClick={handleItemClick}>
          <strong>减速器{curName}</strong>
        </Item>
      </Menu>
    </>
  );
}
