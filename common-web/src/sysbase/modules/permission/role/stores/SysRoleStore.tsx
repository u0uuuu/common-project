import type { TreeSelectProps } from "antd";
import type { SysRoleVO } from "../types/SysRoleVO";
import { create } from "zustand";
import { sysRoleOption } from "../options/SysRoleOption";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";
import { debug } from "@/sysbase/common/utils/Debug";
import { CommonApi } from "@/sysbase/common/api/CommonApi";

interface SysRoleStoreProps {
  isLoading: boolean;
  refreshInterval: number;
  lastRefreshTime?: Date;

  sysRoleVOItems?: SysRoleVO[];
  sysRoleTreeSelectData?: TreeSelectProps["treeData"];

  refreshRoleData: () => Promise<void>;
  tryRefreshRoleData: () => void;

  isNeedRefresh: () => boolean;
}

export const useSysRoleStore = create<SysRoleStoreProps>((set, get) => ({
  isLoading: false,
  refreshInterval: 10,
  lastRefreshTime: undefined,

  sysRoleVOItems: undefined,
  sysRoleTreeSelectData: undefined,

  refreshRoleData: async () => {
    //刷新数据
    set({ isLoading: true });
    try {
      const response = await CommonApi.queryTree<SysRoleVO>(
        sysRoleOption.apiRootPath,
        undefined,
      );

      const sysRoleVOItems: SysRoleVO[] = response.data;
      const sysRoleTreeSelectData = TreeUtil.GetTreeSelectData<SysRoleVO>(
        sysRoleVOItems,
        "name",
        "id",
        "children",
        "string",
      );

      set({
        sysRoleVOItems,
        sysRoleTreeSelectData,
        lastRefreshTime: new Date(),
      });

      debug.log("sysRoleVOItems", sysRoleVOItems);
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
    if (get().sysRoleVOItems == undefined) {
      return true;
    }
    return false;
  },
}));

export const sysRoleStore = useSysRoleStore.getState();
