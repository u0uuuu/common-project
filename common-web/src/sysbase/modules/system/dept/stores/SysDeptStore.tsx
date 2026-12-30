import type { TreeSelectProps } from "antd";
import type { SysDeptVO } from "../types/SysDeptVO";
import { create } from "zustand";
import { sysDeptOption } from "../options/SysDeptOption";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";
import { debug } from "@/sysbase/common/utils/Debug";
import { CommonApi } from "@/sysbase/common/api/CommonApi";

interface SysDeptStoreProps {
  isLoading: boolean;
  refreshInterval: number;
  lastRefreshTime?: Date;

  sysDeptTreeVOItems?: SysDeptVO[];
  sysDeptTreeSelectData?: TreeSelectProps["treeData"];

  refreshDeptData: () => Promise<void>;
  tryRefreshDeptData: () => void;

  isNeedRefresh: () => boolean;
}

export const useSysDeptStore = create<SysDeptStoreProps>((set, get) => ({
  isLoading: false,
  refreshInterval: 10,
  lastRefreshTime: undefined,

  sysDeptTreeVOItems: undefined,
  sysDeptTreeSelectData: undefined,

  refreshDeptData: async () => {
    //刷新数据
    set({ isLoading: true });
    try {
      const response = await CommonApi.queryTree<SysDeptVO>(
        sysDeptOption.apiRootPath,
        undefined,
      );

      const sysDeptTreeVOItems: SysDeptVO[] = response.data;
      const sysDeptTreeSelectData = TreeUtil.GetTreeSelectData<SysDeptVO>(
        sysDeptTreeVOItems,
        "name",
        "id",
        "children",
        "string",
      );

      set({
        sysDeptTreeVOItems,
        sysDeptTreeSelectData,
        lastRefreshTime: new Date(),
      });

      debug.log("sysDeptTreeVO", sysDeptTreeVOItems);
    } catch (error) {
      console.error(error);
    } finally {
      set({ isLoading: false });
    }
  },

  tryRefreshDeptData: () => {
    if (get().isNeedRefresh()) {
      //刷新数据
      get().refreshDeptData();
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
    if (get().sysDeptTreeSelectData == undefined) {
      return true;
    }
    return false;
  },
}));

export const sysDeptStore = useSysDeptStore.getState();
