import { MoreOutlined } from "@ant-design/icons";
import { type MenuProps, Dropdown, Tooltip } from "antd";
import { useState } from "react";

// 菜单状态只在此组件内更新，避免打开菜单时重新渲染整个表格。
export function FileMoreAction({ items }: { items: MenuProps["items"] }) {
  const [open, setOpen] = useState(false);

  return (
    <span className={open ? "sys-file-more-open" : undefined}>
      <Dropdown
        menu={{ items, onClick: () => setOpen(false) }}
        trigger={["hover", "click"]}
        placement="bottomRight"
        open={open}
        onOpenChange={setOpen}
      >
        <Tooltip title="更多操作" open={open ? false : undefined}>
          <a
            role="button"
            tabIndex={0}
            aria-label="更多操作"
            aria-haspopup="menu"
            aria-expanded={open}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                event.currentTarget.click();
              }
            }}
          >
            <MoreOutlined />
          </a>
        </Tooltip>
      </Dropdown>
    </span>
  );
}
