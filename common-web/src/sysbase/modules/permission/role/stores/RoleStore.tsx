import type { TreeSelectProps } from "antd";
import type { RoleVO } from "../types/RoleVO";
import { create } from "zustand";
import { roleOption } from "../options/RoleOption";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";
import { debug } from "@/sysbase/common/utils/Debug";
import { CommonApi } from "@/sysbase/common/api/CommonApi";

interface RoleStoreProps {
  isLoading: boolean;
  refreshInterval: number;
  lastRefreshTime?: Date;

  roleVOItems?: RoleVO[];
  roleTreeSelectData?: TreeSelectProps["treeData"];

  refreshRoleData: () => Promise<void>;
  tryRefreshRoleData: () => void;

  isNeedRefresh: () => boolean;
}

export const useRoleStore = create<RoleStoreProps>((set, get) => ({
  isLoading: false,
  refreshInterval: 10,
  lastRefreshTime: undefined,

  roleVOItems: undefined,
  roleTreeSelectData: undefined,

  refreshRoleData: async () => {
    //刷新数据
    set({ isLoading: true });
    try {
      const response = await CommonApi.queryTree<RoleVO>(
        roleOption.apiRootPath,
        undefined,
      );

      const roleVOItems: RoleVO[] = response.data;
      const roleTreeSelectData = TreeUtil.GetTreeSelectData<RoleVO>(
        roleVOItems,
        "name",
        "id",
        "children",
        "string",
      );

      set({
        roleVOItems,
        roleTreeSelectData,
        lastRefreshTime: new Date(),
      });

      debug.log("roleVOItems", roleVOItems);
    } catch (error) {
      console.error(error);
    } finally {
      set({ isLoading: false });
    }
  },

  tryRefreshRoleData: () => {
    if (get().isNeedRefresh()) {
      //刷新数据
      get().refreshRoleData();
    }
  },

  isNeedRefresh: () => {
    if (get().isLoading) {
      return false;
    }
    if (get().lastRefreshTime == undefined) {
      return true;
    } else if (
      Date.now() - get().lastRefreshTime!.getTime() >
      get().refreshInterval * 1000
    ) {
      return true;
    }
    if (get().roleVOItems == undefined) {
      return true;
    }
    return false;
  },
}));

export const roleStore = useRoleStore.getState();
