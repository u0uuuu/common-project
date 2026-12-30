import type { SysModulePermissionVO } from "../types/SysModulePermissionVO";
import { create } from "zustand";
// import { CommonApi } from "@/sysbase/common/api/CommonApi";
// import type { SysModulePermissionQO } from "../types/SysModulePermissionQO";
// import { sysModulePermissionOption } from "../options/SysModulePermissionOption";
import { MenuUtil } from "../utils/MenuUtil";
import type { BreadcrumbProps, MenuProps } from "antd";
import type { ItemType, SubMenuType } from "antd/es/menu/interface";
import { useSystemThemeStore } from "@/sysbase/modules/config/stores/useSystemThemeStore";
import { AppstoreTwoTone } from "@ant-design/icons";

interface SysNavStoreProps {
  // 请求菜单数据
  // queryMenu: () => void;
  // 更新菜单数据
  updateMenuInfo: (menuMetaItems: SysModulePermissionVO[]) => void;

  getMenuStyle: () => string;

  // 路由更新事件处理
  routePathUpdated: (routePath: string) => void;

  // 当前RoutePath
  curRoutePath: string;

  // 菜单元数据
  menuMetaIdMap: Map<string, SysModulePermissionVO>;
  menuMetaRouteMap: Map<string, SysModulePermissionVO>;

  popMenuTreeData: MenuProps["items"];

  // 折叠菜单
  menuTreeData: MenuProps["items"];
  menuTreeDataIdMap: Map<string, ItemType>;
  menuSelectedKeys: string[];
  menuOpenKeys: string[];
  menuOnOpenChange: MenuProps["onOpenChange"];

  // 分体菜单
  // 分体菜单1
  menu1TreeData: MenuProps["items"];
  menu1SelectedKeys: string[];
  // 分体菜单2
  menu2TreeData: MenuProps["items"];
  menu2SelectedKeys: string[];
  menu2OpenKeys: string[];
  menu2OnOpenChange: MenuProps["onOpenChange"];
  updateMenu2TreeData: (menu1Id: string) => void;

  // 顶部TabBar数据
  tabBarMap: Map<string, string>;

  // 面包屑数据
  breadcrumbData: BreadcrumbProps["items"];
}

export const useSysNavStore = create<SysNavStoreProps>((set, get) => ({
  // queryMenu: async () => {
  //   const response = await CommonApi.QueryList<
  //     SysModulePermissionVO,
  //     SysModulePermissionQO
  //   >(sysModulePermissionOption.apiRootPath, undefined);
  //   const menuMetaItems: SysModulePermissionVO[] = response.data;
  //   get().updateMenuInfo(menuMetaItems);
  // },

  updateMenuInfo: (menuMetaItems: SysModulePermissionVO[]) => {
    // console.log("updateMenuInfo", menuMetaItems);

    const menuMetaIdMap = new Map<string, SysModulePermissionVO>();
    const menuMetaRouteMap = new Map<string, SysModulePermissionVO>();
    for (const item of menuMetaItems) {
      if (
        item.type == "Page" ||
        item.type == "Dir" ||
        item.type == "InnerLink" ||
        item.type == "OuterLink"
      ) {
        menuMetaIdMap.set(item.id, item);
        menuMetaRouteMap.set(item.route, item);
      }
    }

    // 全部菜单数据
    const menuTreeData = MenuUtil.permissionTreeToMenu(
      MenuUtil.originalMapToTree(menuMetaIdMap),
    );

    // 弹出菜单
    const popMenuTreeData = [
      {
        key: "pop",
        label: "",
        icon: <AppstoreTwoTone style={{ transform: "Scale(1.5)" }} />,
        children: menuTreeData,
      },
    ];

    // 一级菜单数据
    const menu1TreeData: MenuProps["items"] =
      MenuUtil.getMenu1TreeData(menuTreeData);
    // const menuTreeDataIdMap = new Map<string, ItemType>();
    const menuTreeDataIdMap = MenuUtil.menuToMap(menuTreeData);
    // for (const menuItem of menuTreeData) {
    //   if (menuItem && menuItem.key) {
    //     menuTreeDataIdMap.set(menuItem.key as string, menuItem);
    //   }
    // }

    set({
      popMenuTreeData,
      menuMetaIdMap,
      menuMetaRouteMap,
      menuTreeData,
      menu1TreeData,
      menuTreeDataIdMap,
    });
  },

  curRoutePath: "",
  menuMetaIdMap: new Map<string, SysModulePermissionVO>(),
  menuMetaRouteMap: new Map<string, SysModulePermissionVO>(),
  menuTreeData: [],

  popMenuTreeData: [],

  menuSelectedKeys: [],
  menuOpenKeys: [],

  getMenuStyle: () => {
    return useSystemThemeStore.getState().menuLayout;
  },

  routePathUpdated: (routePath: string) => {
    if (get().curRoutePath.toLowerCase() == routePath.toLowerCase()) {
      return;
    }

    const menuStyle = get().getMenuStyle();
    // console.log(menuStyle);

    const tabBarMap = new Map(get().tabBarMap);
    tabBarMap.set(routePath, get().menuMetaRouteMap.get(routePath)?.name || "");

    let openKeys: string[] = [];
    if (menuStyle == "Left") {
      openKeys = [...get().menuOpenKeys];
    }
    const menuMeta = get().menuMetaRouteMap.get(routePath);
    if (!menuMeta) return;
    const selectedId = menuMeta.id;
    let curId = menuMeta.id;
    let parentId = get().menuMetaIdMap.get(curId)?.parentId;
    const selectedIds: string[] = [];
    while (parentId != null && parentId != "-1") {
      selectedIds.unshift(parentId);
      curId = parentId;
      if (openKeys.includes(curId) == false) {
        openKeys.push(curId);
      }
      parentId = get().menuMetaIdMap.get(curId)?.parentId;
    }

    selectedIds.push(selectedId);

    const breadcrumbData: BreadcrumbProps["items"] = [];
    // 更新面包屑数据
    for (const id of selectedIds) {
      const menu = get().menuTreeDataIdMap.get(id) as SubMenuType;
      if (menu) {
        breadcrumbData.push({
          title: (
            <>
              {menu.icon}
              <span>{menu.label}</span>
            </>
          ),
          // menu:
          //   menu.children && menu.children.length > 0
          //     ? { items: menu.children }
          //     : undefined,
          // onClick: (e) => {
          //   console.log(e);
          // },
        });
      }
      // console.log(get().menuMetaIdMap.get(id)?.name);
    }

    if (menuStyle == "Left") {
      set({
        curRoutePath: routePath,
        menuSelectedKeys: [selectedId],
        menuOpenKeys: openKeys,
        tabBarMap,
        breadcrumbData,
      });
    } else if (menuStyle == "Left-Top") {
      const menu1SelectedKeys: string[] = [openKeys[openKeys.length - 1]];
      openKeys.pop();
      const menu2SelectedKeys: string[] = [selectedId];

      // get().updateMenu2TreeData(menu1SelectedKeys[0]);

      const menu2TreeData = (
        get().menuTreeDataIdMap.get(menu1SelectedKeys[0]) as SubMenuType
      ).children;

      set({
        curRoutePath: routePath,
        menu1SelectedKeys,
        menu2SelectedKeys,
        menu2TreeData,
        menu2OpenKeys: openKeys,
        tabBarMap,
        breadcrumbData,
      });
    }
  },

  menuOnOpenChange: (openKeys: string[]) => {
    set({ menuOpenKeys: openKeys });
  },

  getMenuMeta: (id: string) => {
    return get().menuMetaIdMap.get(id);
  },

  tabBarMap: new Map<string, string>(),
  breadcrumbData: [],

  menu1TreeData: [],
  menuTreeDataIdMap: new Map<string, ItemType>(),
  menu2TreeData: [],

  updateMenu2TreeData: (id: string) => {
    const menu2TreeData = (get().menuTreeDataIdMap.get(id) as SubMenuType)
      .children;
    set({
      menu2TreeData,
      menu1SelectedKeys: [id],
    });
  },

  // 选择的菜单1Key
  menu1SelectedKeys: [],
  // 选择的菜单2Key
  menu2SelectedKeys: [],
  // 展开的菜单2Key
  menu2OpenKeys: [],

  menu2OnOpenChange: (openKeys: string[]) => {
    set({ menu2OpenKeys: openKeys });
  },
}));

export const sysNavStore = useSysNavStore.getState();
