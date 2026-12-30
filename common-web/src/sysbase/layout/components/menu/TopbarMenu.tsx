import { Menu } from "antd";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSysNavStore } from "@/sysbase/modules/permission/function/stores/SysNavStore";
import { useSystemThemeStore } from "@/sysbase/modules/config/stores/useSystemThemeStore";

export function TopbarMenu() {
  const sidebarMenuTheme = useSystemThemeStore((s) => s.menuTheme);
  const menuTreeData = useSysNavStore((s) => s.menuTreeData);
  const menuSelectedKeys = useSysNavStore((s) => s.menuSelectedKeys);
  const routePathUpdated = useSysNavStore((s) => s.routePathUpdated);
  // const queryMenu = useSysNavStore((s) => s.queryMenu);
  const menuMetaIdMap = useSysNavStore((s) => s.menuMetaIdMap);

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
      <div style={{ userSelect: "none" }}>
        <Menu
          theme={sidebarMenuTheme}
          mode="horizontal"
          items={menuTreeData}
          selectedKeys={menuSelectedKeys}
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
      </div>
    </>
  );
}
