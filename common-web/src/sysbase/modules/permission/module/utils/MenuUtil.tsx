import type { MenuProps } from "antd";
import type { SysModulePermissionVO } from "../types/SysModulePermissionVO";
import type { MenuItemType } from "antd/es/menu/interface";
import { Icon } from "@/sysbase/common/components/Icon";

type MenuItem = Required<MenuProps>["items"][number];

export class MenuUtil {
  public static originalMapToTree(
    map: Map<string, SysModulePermissionVO>,
  ): SysModulePermissionVO[] {
    const tree: SysModulePermissionVO[] = [];

    map.forEach((item) => {
      item.children = [];
    });

    map.forEach((item) => {
      if (item.parentId === "-1") {
        tree.push(item);
        return;
      }

      const parent = map.get(item.parentId);

      if (parent) {
        parent.children.push(item);
      }
    });

    const sortTree = (items: SysModulePermissionVO[]) => {
      items.sort((a, b) => a.sort - b.sort);

      items.forEach((item) => {
        if (item.children.length > 0) {
          sortTree(item.children);
        }
      });
    };

    sortTree(tree);

    return tree;
  }

  public static permissionTreeToMenu(
    tree: SysModulePermissionVO[],
  ): MenuItem[] {
    return tree.map((item) => ({
      key: item.id,
      label: item.name,
      icon: <Icon icon={item.icon} size={20} />,
      children:
        item.children.length > 0
          ? MenuUtil.permissionTreeToMenu(item.children)
          : undefined,
    }));
  }

  public static getMenu1TreeData(menuTreeData: MenuProps["items"]) {
    if (!menuTreeData) return [];
    return menuTreeData.map((item) => ({
      key: (item as MenuItemType)?.key,
      label: (item as MenuItemType)?.label,
      icon: (item as MenuItemType)?.icon,
    }));
  }

  public static menuToMap(items: MenuItem[]) {
    const map = new Map<string, MenuItem>();

    function loop(list: MenuItem[]) {
      list.forEach((item) => {
        if (!item || !("key" in item)) {
          return;
        }

        map.set(String(item.key), item);

        if ("children" in item && item.children) {
          loop(item.children);
        }
      });
    }

    loop(items);

    return map;
  }
}
