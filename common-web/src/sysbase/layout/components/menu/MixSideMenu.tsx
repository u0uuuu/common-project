import { Menu } from "antd";
import { useNavigate } from "react-router-dom";
import { useSysNavStore } from "@/sysbase/modules/permission/function/stores/SysNavStore";
import { useSystemThemeStore } from "@/sysbase/modules/config/stores/useSystemThemeStore";

export function MixSideMenu() {
  const sidebarMenuTheme = useSystemThemeStore((s) => s.menuTheme);
  const menu2TreeData = useSysNavStore((s) => s.menu2TreeData);
  const menu2OpenKeys = useSysNavStore((s) => s.menu2OpenKeys);
  const menu2OnOpenChange = useSysNavStore((s) => s.menu2OnOpenChange);
  const menu2SelectedKeys = useSysNavStore((s) => s.menu2SelectedKeys);
  const menuMetaIdMap = useSysNavStore((s) => s.menuMetaIdMap);
  const navigate = useNavigate();

  return (
    <>
      <Menu
        style={{ userSelect: "none" }}
        theme={sidebarMenuTheme}
        mode="inline"
        items={menu2TreeData}
        selectedKeys={menu2SelectedKeys}
        openKeys={menu2OpenKeys}
        onOpenChange={menu2OnOpenChange}
        onSelect={(e) => {
          const menuId = e.key;
          const menuMeta = menuMetaIdMap.get(menuId);
          if (!menuMeta) return;
          if (menuMeta.type == "Page") {
            navigate(menuMeta.route);
          } else if (menuMeta.type == "OuterLink") {
            window.open("https://www.baidu.com", "_blank");
          }
        }}
      />
    </>
  );
}
