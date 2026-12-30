import type { SelectProps } from "antd";
import type { SysPostVO } from "../types/SysPostVO";
import { create } from "zustand";
import { sysPostOption } from "../options/SysPostOption";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";
import { debug } from "@/sysbase/common/utils/Debug";
import { CommonApi } from "@/sysbase/common/api/CommonApi";

interface SysPostStoreProps {
  isLoading: boolean;
  refreshInterval: number;
  lastRefreshTime?: Date;

  sysPostVOItems?: SysPostVO[];
  sysPostSelectData?: SelectProps["options"];

  refreshPostData: () => Promise<void>;
  tryRefreshPostData: () => void;

  isNeedRefresh: () => boolean;
}

export const useSysPostStore = create<SysPostStoreProps>((set, get) => ({
  isLoading: false,
  refreshInterval: 10,
  lastRefreshTime: undefined,

  sysPostVOItems: undefined,
  sysPostSelectData: undefined,

  refreshPostData: async () => {
    //刷新数据
    set({ isLoading: true });
    try {
      const response = await CommonApi.queryTree<SysPostVO>(
        sysPostOption.apiRootPath,
        undefined,
      );

      const sysPostVOItems: SysPostVO[] = response.data;
      const sysPostSelectData = TreeUtil.GetSelectData<SysPostVO>(
        sysPostVOItems,
        "name",
        "id",
        "string",
      );

      set({
        sysPostVOItems,
        sysPostSelectData,
        lastRefreshTime: new Date(),
      });

      debug.log("sysPostTreeVO", sysPostVOItems);
    } catch (error) {
      console.error(error);
    } finally {
      set({ isLoading: false });
    }
  },

  tryRefreshPostData: () => {
    if (get().isNeedRefresh()) {
      //刷新数据
      get().refreshPostData();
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
    if (get().sysPostSelectData == undefined) {
      return true;
    }
    return false;
  },
}));

export const sysPostStore = useSysPostStore.getState();
