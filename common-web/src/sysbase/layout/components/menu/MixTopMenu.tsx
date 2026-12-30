import { Menu } from "antd";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSysNavStore } from "@/sysbase/modules/permission/function/stores/SysNavStore";
import { useSystemThemeStore } from "@/sysbase/modules/config/stores/useSystemThemeStore";

export function MixTopMenu() {
  const sidebarMenuTheme = useSystemThemeStore((s) => s.menuTheme);
  const menu1TreeData = useSysNavStore((s) => s.menu1TreeData);
  const menu1SelectedKeys = useSysNavStore((s) => s.menu1SelectedKeys);
  const routePathUpdated = useSysNavStore((s) => s.routePathUpdated);
  // const queryMenu = useSysNavStore((s) => s.queryMenu);
  const menuMetaIdMap = useSysNavStore((s) => s.menuMetaIdMap);
  const updateMenu2TreeData = useSysNavStore((s) => s.updateMenu2TreeData);

  const navigate = useNavigate();
  const location = useLocation();

  async function query() {
    // await queryMenu();
    routePathUpdated(location.pathname);
  }

  useEffect(() => {
    query();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    routePathUpdated(location.pathname);
  }, [location.pathname, routePathUpdated]);

  return (
    <>
      <Menu
        style={{ userSelect: "none" }}
        theme={sidebarMenuTheme}
        mode="horizontal"
        items={menu1TreeData}
        selectedKeys={menu1SelectedKeys}
        onSelect={(e) => {
          const menuId = e.key;
          const menuMeta = menuMetaIdMap.get(menuId);
          if (!menuMeta) return;
          if (menuMeta.type == "Dir") {
            updateMenu2TreeData(e.key);
          } else if (menuMeta.type == "Page") {
            navigate(menuMeta.route);
          } else if (menuMeta.type == "OuterLink") {
            window.open("https://www.baidu.com", "_blank");
          }
        }}
      />
    </>
  );
}
