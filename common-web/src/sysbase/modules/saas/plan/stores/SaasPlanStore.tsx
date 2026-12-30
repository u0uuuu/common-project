import type { SelectProps } from "antd";
import type { SaasPlanVO } from "../types/SaasPlanVO";
import { create } from "zustand";
import { saasPlanOption } from "../options/SaasPlanOption";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";
import { debug } from "@/sysbase/common/utils/Debug";
import { CommonApi } from "@/sysbase/common/api/CommonApi";

/** Saas套餐选择框的缓存数据和刷新操作。 */
interface SaasPlanStoreProps {
  isLoading: boolean;
  refreshInterval: number;
  lastRefreshTime?: Date;

  saasPlanVOItems?: SaasPlanVO[];
  saasPlanSelectData?: SelectProps["options"];

  refreshSaasPlanData: () => Promise<void>;
  tryRefreshSaasPlanData: () => void;

  isNeedRefresh: () => boolean;
}

export const useSaasPlanStore = create<SaasPlanStoreProps>(
  (set, get) => ({
    isLoading: false,
    refreshInterval: 10,
    lastRefreshTime: undefined,

    saasPlanVOItems: undefined,
    saasPlanSelectData: undefined,

    refreshSaasPlanData: async () => {
      // 刷新Saas套餐选项。
      // 标记请求进行中，避免其他选择框重复加载。
      set({ isLoading: true });
      try {
        // 通过模块接口读取Saas套餐列表。
        const response = await CommonApi.queryTree<SaasPlanVO>(
          saasPlanOption.apiRootPath,
          undefined,
        );

        // 将名称和主键转换为下拉选项。
        const saasPlanVOItems: SaasPlanVO[] = response.data;
        const saasPlanSelectData = TreeUtil.GetSelectData<SaasPlanVO>(
          saasPlanVOItems,
          "name",
          "id",
          "string",
        );

        // 同步保存原始数据、选项和刷新时间。
        set({
          saasPlanVOItems,
          saasPlanSelectData,
          lastRefreshTime: new Date(),
        });

        debug.log("saasPlanVOItems", saasPlanVOItems);
      } catch (error) {
        // 请求失败时保留上次成功加载的数据。
        console.error(error);
      } finally {
        // 无论成功或失败都结束加载状态。
        set({ isLoading: false });
      }
    },

    tryRefreshSaasPlanData: () => {
      if (get().isNeedRefresh()) {
        // 刷新Saas套餐选项。
        get().refreshSaasPlanData();
      }
    },

    isNeedRefresh: () => {
      // 加载期间跳过刷新，首次加载、缓存超时或缺少选项时重新请求。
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
      if (get().saasPlanSelectData == undefined) {
        return true;
      }
      return false;
    },
  }),
);

export const saasPlanStore = useSaasPlanStore.getState();
