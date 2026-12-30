import type { TreeSelectProps } from "antd";
import type { DeptVO } from "../types/DeptVO";
import { create } from "zustand";
import { deptOption } from "../options/DeptOption";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";
import { debug } from "@/sysbase/common/utils/Debug";
import { CommonApi } from "@/sysbase/common/api/CommonApi";

interface DeptStoreProps {
  isLoading: boolean;
  refreshInterval: number;
  lastRefreshTime?: Date;

  deptTreeVOItems?: DeptVO[];
  deptTreeSelectData?: TreeSelectProps["treeData"];

  refreshDeptData: () => Promise<void>;
  tryRefreshDeptData: () => void;

  isNeedRefresh: () => boolean;
}

export const useDeptStore = create<DeptStoreProps>((set, get) => ({
  isLoading: false,
  refreshInterval: 10,
  lastRefreshTime: undefined,

  deptTreeVOItems: undefined,
  deptTreeSelectData: undefined,

  refreshDeptData: async () => {
    //刷新数据
    set({ isLoading: true });
    try {
      const response = await CommonApi.queryTree<DeptVO>(
        deptOption.apiRootPath,
        undefined,
      );

      const deptTreeVOItems: DeptVO[] = response.data;
      const deptTreeSelectData = TreeUtil.GetTreeSelectData<DeptVO>(
        deptTreeVOItems,
        "name",
        "id",
        "children",
        "string",
      );

      set({
        deptTreeVOItems,
        deptTreeSelectData,
        lastRefreshTime: new Date(),
      });

      debug.log("deptTreeVO", deptTreeVOItems);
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
    if (get().deptTreeSelectData == undefined) {
      return true;
    }
    return false;
  },
}));

export const deptStore = useDeptStore.getState();
