import type { SelectProps } from "antd";
import type { AiProviderVO } from "../types/AiProviderVO";
import { create } from "zustand";
import { aiProviderOption } from "../options/AiProviderOption";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";
import { debug } from "@/sysbase/common/utils/Debug";
import { CommonApi } from "@/sysbase/common/api/CommonApi";

interface AiProviderStoreProps {
  isLoading: boolean;
  refreshInterval: number;
  lastRefreshTime?: Date;

  aiProviderVOItems?: AiProviderVO[];
  aiProviderSelectData?: SelectProps["options"];

  refreshProviderData: () => Promise<void>;
  tryRefreshProviderData: () => void;

  isNeedRefresh: () => boolean;
}

export const useAiProviderStore = create<AiProviderStoreProps>((set, get) => ({
  isLoading: false,
  refreshInterval: 10,
  lastRefreshTime: undefined,

  aiProviderVOItems: undefined,
  aiProviderSelectData: undefined,

  refreshProviderData: async () => {
    //刷新数据
    set({ isLoading: true });
    try {
      const response = await CommonApi.queryTree<AiProviderVO>(
        aiProviderOption.apiRootPath,
        undefined,
      );

      const aiProviderVOItems: AiProviderVO[] = response.data;
      const aiProviderSelectData = TreeUtil.GetSelectData<AiProviderVO>(
        aiProviderVOItems,
        "name",
        "id",
        "string",
      );

      set({
        aiProviderVOItems,
        aiProviderSelectData,
        lastRefreshTime: new Date(),
      });

      debug.log("aiProviderVOItems", aiProviderVOItems);
    } catch (error) {
      console.error(error);
    } finally {
      set({ isLoading: false });
    }
  },

  tryRefreshProviderData: () => {
    if (get().isNeedRefresh()) {
      //刷新数据
      get().refreshProviderData();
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
    if (get().aiProviderSelectData == undefined) {
      return true;
    }
    return false;
  },
}));

export const aiProviderStore = useAiProviderStore.getState();
