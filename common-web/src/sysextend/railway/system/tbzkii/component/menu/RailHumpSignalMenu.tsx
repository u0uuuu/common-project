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

export function RailHumpSignalMenu({ onSelect, curName }: MenuProps) {
  useEffect(() => {});

  function handleItemClick(args: ItemParams<ItemProps, ItemData>) {
    const id = args.id;
    onSelect?.("RailHumpSignalMenu", id || "");
  }

  const parentMenuStyle: React.CSSProperties = {
    fontSize: "14px",
  };

  return (
    <>
      <Menu
        animation={false}
        id={"RailHumpSignalMenu"}
        style={parentMenuStyle}
      >
        <Item id="stop" onClick={handleItemClick}>
          停车
        </Item>

        <Separator />

        <Item id="speed_up" onClick={handleItemClick}>
          加速
        </Item>

        <Separator />

        <Item id="speed_keep" onClick={handleItemClick}>
          定速
        </Item>

        <Separator />

        <Item id="speed_down" onClick={handleItemClick}>
          减速
        </Item>

        <Separator />

        <Item id="back" onClick={handleItemClick}>
          后退
        </Item>

        <Separator />

        <Item id="no_slipping" onClick={handleItemClick}>
          禁溜
        </Item>

        <Separator />

        <Item id="bypass" onClick={handleItemClick}>
          迂回
        </Item>

        <Separator />

        <Item id="close_shunting_signal" onClick={handleItemClick}>
          关闭调车信号
        </Item>

        <Item id="cancel_route" onClick={handleItemClick}>
          取消进路
        </Item>

        <Item id="unlock_route" onClick={handleItemClick}>
          解锁进路
        </Item>

        <Separator />

        <Item id="hump_signal" onClick={handleItemClick}>
          <strong>驼峰信号机{curName}</strong>
        </Item>
      </Menu>
    </>
  );
}
