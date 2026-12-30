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

export function RailTrackMenu({ onSelect, curName }: MenuProps) {
  useEffect(() => {});

  function handleItemClick(args: ItemParams<ItemProps, ItemData>) {
    const id = args.id;
    onSelect?.("RailTrackMenu", id || "");
  }

  const parentMenuStyle: React.CSSProperties = {
    fontSize: "14px",
  };

  return (
    <>
      <Menu animation={false} id={"RailTrackMenu"} style={parentMenuStyle}>
        <Item id="track_lock" onClick={handleItemClick}>
          股道封锁
        </Item>

        <Item id="track_unlock" onClick={handleItemClick}>
          解除股道封锁
        </Item>

        <Separator />

        <Item id="allow_departure" onClick={handleItemClick}>
          允许发车
        </Item>

        <Item id="cancel_departure" onClick={handleItemClick}>
          取消允许发车
        </Item>

        <Separator />

        <Item id="select_track" onClick={handleItemClick}>
          <strong>{curName}道</strong>
        </Item>
      </Menu>
    </>
  );
}
