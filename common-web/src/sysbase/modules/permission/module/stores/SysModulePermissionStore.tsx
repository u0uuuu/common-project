import type { TreeProps, TreeSelectProps } from "antd";
import type { SysModulePermissionVO } from "../types/SysModulePermissionVO";
import { create } from "zustand";
import { sysModulePermissionOption } from "../options/SysModulePermissionOption";
import { SysModulePermissionUtil } from "../utils/SysModulePermissionUtil";
import { CommonApi } from "@/sysbase/common/api/CommonApi";

interface SysModulePermissionStoreProps {
  isLoading: boolean;
  refreshInterval: number;
  lastRefreshTime?: Date;

  sysModulePermissionVOItems?: SysModulePermissionVO[];
  sysModulePermissionTreeData?: TreeProps["treeData"];
  sysModulePermissionTreeSelectData?: TreeSelectProps["treeData"];

  refreshModulePermissionData: () => Promise<void>;
  tryRefreshModulePermissionData: () => void;

  isNeedRefresh: () => boolean;
}

export const useSysModulePermissionStore =
  create<SysModulePermissionStoreProps>((set, get) => ({
    isLoading: false,
    refreshInterval: 24 * 60 * 60,
    lastRefreshTime: undefined,

    sysModulePermissionVOItems: undefined,
    sysModulePermissionTreeSelectData: undefined,

    refreshModulePermissionData: async () => {
      //刷新数据
      set({ isLoading: true });
      try {
        const response = await CommonApi.queryTree<SysModulePermissionVO>(
          sysModulePermissionOption.apiRootPath,
          undefined,
        );

        const sysModulePermissionVOItems: SysModulePermissionVO[] =
          response.data;
        const sysModulePermissionTreeData = SysModulePermissionUtil.GetTreeData(
          sysModulePermissionVOItems,
        );
        const sysModulePermissionTreeSelectData =
          SysModulePermissionUtil.GetTreeSelectData(sysModulePermissionVOItems);

        set({
          sysModulePermissionVOItems,
          sysModulePermissionTreeData,
          sysModulePermissionTreeSelectData,
          lastRefreshTime: new Date(),
        });

        console.log("sysModulePermissionTreeVO", sysModulePermissionVOItems);
        console.log(
          "sysModulePermissionSelectData",
          sysModulePermissionTreeSelectData,
        );
      } catch (error) {
        console.error(error);
      } finally {
        set({ isLoading: false });
      }
    },

    tryRefreshModulePermissionData: () => {
      if (get().isNeedRefresh()) {
        //刷新数据
        get().refreshModulePermissionData();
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
      if (get().sysModulePermissionTreeSelectData == undefined) {
        return true;
      }
      return false;
    },
  }));

export const sysModulePermissionStore = useSysModulePermissionStore.getState();
