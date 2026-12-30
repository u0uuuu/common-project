import type { SelectProps } from "antd";
import type { SaasTenantVO } from "../types/SaasTenantVO";
import { create } from "zustand";
import { saasTenantOption } from "../options/SaasTenantOption";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";
import { debug } from "@/sysbase/common/utils/Debug";
import { CommonApi } from "@/sysbase/common/api/CommonApi";

/** Saas租户选择框的缓存数据和刷新操作。 */
interface SaasTenantStoreProps {
  isLoading: boolean;
  refreshInterval: number;
  lastRefreshTime?: Date;

  saasTenantVOItems?: SaasTenantVO[];
  saasTenantSelectData?: SelectProps["options"];

  refreshSaasTenantData: () => Promise<void>;
  tryRefreshSaasTenantData: () => void;

  isNeedRefresh: () => boolean;
}

export const useSaasTenantStore = create<SaasTenantStoreProps>((set, get) => ({
  isLoading: false,
  refreshInterval: 10,
  lastRefreshTime: undefined,

  saasTenantVOItems: undefined,
  saasTenantSelectData: undefined,

  refreshSaasTenantData: async () => {
    // 刷新Saas租户选项。
    // 标记请求进行中，避免其他选择框重复加载。
    set({ isLoading: true });
    try {
      // 通过模块接口读取Saas租户列表。
      const response = await CommonApi.queryTree<SaasTenantVO>(
        saasTenantOption.apiRootPath,
        undefined,
      );

      // 将名称和主键转换为下拉选项。
      const saasTenantVOItems: SaasTenantVO[] = response.data;
      const saasTenantSelectData = TreeUtil.GetSelectData<SaasTenantVO>(
        saasTenantVOItems,
        "name",
        "id",
        "string",
      );

      // 同步保存原始数据、选项和刷新时间。
      set({
        saasTenantVOItems,
        saasTenantSelectData,
        lastRefreshTime: new Date(),
      });

      debug.log("saasTenantVOItems", saasTenantVOItems);
    } catch (error) {
      // 请求失败时保留上次成功加载的数据。
      console.error(error);
    } finally {
      // 无论成功或失败都结束加载状态。
      set({ isLoading: false });
    }
  },

  tryRefreshSaasTenantData: () => {
    if (get().isNeedRefresh()) {
      // 刷新Saas租户选项。
      get().refreshSaasTenantData();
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
    if (get().saasTenantSelectData == undefined) {
      return true;
    }
    return false;
  },
}));

export const saasTenantStore = useSaasTenantStore.getState();
