import type { SelectProps } from "antd";
import type { PostVO } from "../types/PostVO";
import { create } from "zustand";
import { postOption } from "../options/PostOption";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";
import { debug } from "@/sysbase/common/utils/Debug";
import { CommonApi } from "@/sysbase/common/api/CommonApi";

interface PostStoreProps {
  isLoading: boolean;
  refreshInterval: number;
  lastRefreshTime?: Date;

  postVOItems?: PostVO[];
  postSelectData?: SelectProps["options"];

  refreshPostData: () => Promise<void>;
  tryRefreshPostData: () => void;

  isNeedRefresh: () => boolean;
}

export const usePostStore = create<PostStoreProps>((set, get) => ({
  isLoading: false,
  refreshInterval: 10,
  lastRefreshTime: undefined,

  postVOItems: undefined,
  postSelectData: undefined,

  refreshPostData: async () => {
    //刷新数据
    set({ isLoading: true });
    try {
      const response = await CommonApi.queryTree<PostVO>(
        postOption.apiRootPath,
        undefined,
      );

      const postVOItems: PostVO[] = response.data;
      const postSelectData = TreeUtil.GetSelectData<PostVO>(
        postVOItems,
        "name",
        "id",
        "string",
      );

      set({
        postVOItems,
        postSelectData,
        lastRefreshTime: new Date(),
      });

      debug.log("postTreeVO", postVOItems);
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
    if (get().postSelectData == undefined) {
      return true;
    }
    return false;
  },
}));

export const postStore = usePostStore.getState();
