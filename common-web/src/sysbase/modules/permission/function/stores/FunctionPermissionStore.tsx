import type { TreeProps, TreeSelectProps } from "antd";
import type { FunctionPermissionVO } from "../types/FunctionPermissionVO";
import { create } from "zustand";
import { functionPermissionOption } from "../options/FunctionPermissionOption";
import { FunctionPermissionUtil } from "../utils/FunctionPermissionUtil";
import { CommonApi } from "@/sysbase/common/api/CommonApi";

interface FunctionPermissionStoreProps {
  isLoading: boolean;
  refreshInterval: number;
  lastRefreshTime?: Date;

  functionPermissionVOItems?: FunctionPermissionVO[];
  functionPermissionTreeData?: TreeProps["treeData"];
  functionPermissionTreeSelectData?: TreeSelectProps["treeData"];

  refreshFunctionPermissionData: () => Promise<void>;
  tryRefreshFunctionPermissionData: () => void;

  isNeedRefresh: () => boolean;
}

export const useFunctionPermissionStore =
  create<FunctionPermissionStoreProps>((set, get) => ({
    isLoading: false,
    refreshInterval: 24 * 60 * 60,
    lastRefreshTime: undefined,

    functionPermissionVOItems: undefined,
    functionPermissionTreeSelectData: undefined,

    refreshFunctionPermissionData: async () => {
      //刷新数据
      set({ isLoading: true });
      try {
        const response = await CommonApi.queryTree<FunctionPermissionVO>(
          functionPermissionOption.apiRootPath,
          undefined,
        );

        const functionPermissionVOItems: FunctionPermissionVO[] =
          response.data;
        const functionPermissionTreeData = FunctionPermissionUtil.GetTreeData(
          functionPermissionVOItems,
        );
        const functionPermissionTreeSelectData =
          FunctionPermissionUtil.GetTreeSelectData(functionPermissionVOItems);

        set({
          functionPermissionVOItems,
          functionPermissionTreeData,
          functionPermissionTreeSelectData,
          lastRefreshTime: new Date(),
        });

        console.log("functionPermissionTreeVO", functionPermissionVOItems);
        console.log(
          "functionPermissionSelectData",
          functionPermissionTreeSelectData,
        );
      } catch (error) {
        console.error(error);
      } finally {
        set({ isLoading: false });
      }
    },

    tryRefreshFunctionPermissionData: () => {
      if (get().isNeedRefresh()) {
        //刷新数据
        get().refreshFunctionPermissionData();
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
      if (get().functionPermissionTreeSelectData == undefined) {
        return true;
      }
      return false;
    },
  }));

export const functionPermissionStore = useFunctionPermissionStore.getState();
