import { useEffect } from "react";
import { Menu, Item, type ItemParams, Separator } from "react-contexify";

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

export function RailSignalMenu({ onSelect, curName }: MenuProps) {
  useEffect(() => {});

  function handleItemClick(args: ItemParams<ItemProps, ItemData>) {
    const id = args.id;
    onSelect?.("RailSignalMenu", id || "");
  }

  const parentMenuStyle: React.CSSProperties = {
    fontSize: "14px",
  };

  return (
    <>
      <Menu animation={false} id={"RailSignalMenu"} style={parentMenuStyle}>
        <Item id="close_signal" onClick={handleItemClick}>
          关闭信号
        </Item>

        <Item id="cancel_route" onClick={handleItemClick}>
          取消进路
        </Item>

        <Item id="close_unlock" onClick={handleItemClick}>
          关闭并解锁
        </Item>

        <Separator />

        <Item id="signal_info" onClick={handleItemClick}>
          <strong>信号机{curName}</strong>
        </Item>
      </Menu>
    </>
  );
}
