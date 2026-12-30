import { useEffect } from "react";
import { Menu, Item, type ItemParams, Separator } from "react-contexify";

import "react-contexify/dist/ReactContexify.css";

interface ItemProps {
  key: string;
}

// -------- 外部事件：onSelect ----------
interface WeatherMenuProps {
  onSelect?: (menuid: string, action: string) => void;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ItemData = any;

export function WeatherMenu({ onSelect }: WeatherMenuProps) {
  useEffect(() => {});

  function handleItemClick(args: ItemParams<ItemProps, ItemData>) {
    const id = args.id;
    onSelect?.("WeatherMenu", id || "");
  }

  const parentMenuStyle: React.CSSProperties = {
    fontSize: "14px",
  };

  return (
    <>
      <Menu animation={false} id={"WeatherMenu"} style={parentMenuStyle}>
        <Item id="rain_on" onClick={handleItemClick}>
          雨天
        </Item>

        <Item id="rain_off" onClick={handleItemClick}>
          取消雨天
        </Item>

        <Separator />

        <Item id="headwind_on" onClick={handleItemClick}>
          顶风
        </Item>

        <Item id="headwind_off" onClick={handleItemClick}>
          取消顶风
        </Item>
      </Menu>
    </>
  );
}
