import { Menu, type GetProp, type MenuProps } from "antd";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSysNavStore } from "@/sysbase/modules/permission/function/stores/SysNavStore";
import { useSystemThemeStore } from "@/sysbase/modules/config/stores/useSystemThemeStore";

export function OneMenu() {
  const sidebarMenuTheme = useSystemThemeStore((s) => s.menuTheme);
  const popMenuTreeData = useSysNavStore((s) => s.popMenuTreeData);
  const menuSelectedKeys = useSysNavStore((s) => s.menuSelectedKeys);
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

  const stylesFn: MenuProps["styles"] = (): GetProp<
    MenuProps,
    "styles",
    "Return"
  > => {
    return {
      root: {
        border: "0 black solid",
      },
    };
  };

  return (
    <>
      <Menu
        style={{ userSelect: "none", width: "55px" }}
        theme={sidebarMenuTheme}
        mode="inline"
        inlineCollapsed={true}
        items={popMenuTreeData}
        styles={stylesFn}
        selectedKeys={menuSelectedKeys}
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
