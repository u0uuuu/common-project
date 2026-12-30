import { Menu } from "antd";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSysNavStore } from "@/sysbase/modules/permission/function/stores/SysNavStore";
import { useSystemThemeStore } from "@/sysbase/modules/config/stores/useSystemThemeStore";
import { RouterUtil } from "@/sysbase/common/utils/RouterUtil";

export function SidebarMenu() {
  const sidebarMenuTheme = useSystemThemeStore((s) => s.menuTheme);
  const menuTreeData = useSysNavStore((s) => s.menuTreeData);
  const menuOpenKeys = useSysNavStore((s) => s.menuOpenKeys);
  const menuSelectedKeys = useSysNavStore((s) => s.menuSelectedKeys);
  const menuOnOpenChange = useSysNavStore((s) => s.menuOnOpenChange);
  const routePathUpdated = useSysNavStore((s) => s.routePathUpdated);
  // const queryMenu = useSysNavStore((s) => s.queryMenu);
  const menuMetaIdMap = useSysNavStore((s) => s.menuMetaIdMap);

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
          mode="inline"
          styles={{
            root: {
              border: "none",
            },
          }}
          items={menuTreeData}
          selectedKeys={menuSelectedKeys}
          openKeys={menuOpenKeys}
          onOpenChange={menuOnOpenChange}
          onSelect={(e) => {
            const menuId = e.key;
            const menuMeta = menuMetaIdMap.get(menuId);
            if (!menuMeta) return;

            if (menuMeta.type == "Page") {
              // navigate(menuMeta.route);
              // console.log("RouterUtil.push", menuMeta.route);
              RouterUtil.push(menuMeta.route);
            } else if (menuMeta.type == "OuterLink") {
              window.open("https://www.baidu.com", "_blank");
            }
          }}
        />
      </div>
    </>
  );
}
