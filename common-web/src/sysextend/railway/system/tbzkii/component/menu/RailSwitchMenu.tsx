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

export function RailSwitchMenu({ onSelect, curName }: MenuProps) {
  useEffect(() => {});

  function handleItemClick(args: ItemParams<ItemProps, ItemData>) {
    const id = args.id;
    onSelect?.("RailSwitchMenu", id || "");
  }

  const parentMenuStyle: React.CSSProperties = {
    fontSize: "14px",
  };

  return (
    <>
      <Menu animation={false} id={"RailSwitchMenu"} style={parentMenuStyle}>
        <Item id="switch_normal" onClick={handleItemClick}>
          定位
        </Item>

        <Item id="switch_reverse" onClick={handleItemClick}>
          反位
        </Item>

        <Item id="inspect_switch" onClick={handleItemClick}>
          巡检道岔
        </Item>

        <Separator />

        <Item id="lock_switch" onClick={handleItemClick}>
          封锁道岔
        </Item>

        <Item id="unlock_switch" onClick={handleItemClick}>
          解除封锁
        </Item>

        <Separator />

        <Item id="fault_unlock" onClick={handleItemClick}>
          故障解锁
        </Item>

        <Separator />

        <Item id="clear_command" onClick={handleItemClick}>
          清除命令
        </Item>

        <Separator />

        <Item id="switch_info" onClick={handleItemClick}>
          <strong>道岔{curName}#</strong>
        </Item>
      </Menu>
    </>
  );
}
