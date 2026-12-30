import type { SelectProps, TreeProps, TreeSelectProps } from "antd";
import { create } from "zustand";
import type { SysDictContentVO } from "../../content/types/SysDictContentVO";
import { sysDictContentOption } from "../../content/options/SysDictContentOption";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";
import { CommonApi } from "@/sysbase/common/api/CommonApi";
// import { debug } from "@/sysbase/common/utils/Debug";

interface SysDictTitleStoreProps {
  isLoadingMap: Map<string, boolean>;
  refreshInterval: number;
  lastRefreshTimeMap: Map<string, Date>;

  /*
   * 字典标题编码为key, value为字典内容列表
   */
  sysDictContentVOItemsMap?: Map<string, SysDictContentVO[]>;

  /*
   * 字典标题编码为key, value为Tree组件数据(唯一键是id)
   */
  sysDictTitleIdTreeDataMap?: Map<string, TreeProps["treeData"]>;
  /*
   * 字典标题编码为key, value为Select组件数据(唯一键是id)
   */
  sysDictTitleIdSelectDataMap?: Map<string, SelectProps["options"]>;
  /*
   * 字典标题编码为key, value为TreeSelect组件数据(唯一键是id)
   */
  sysDictTitleIdTreeSelectDataMap?: Map<string, TreeSelectProps["treeData"]>;
  /*
   * 字典标题编码为key, value为Tree组件数据(唯一键是value)
   */
  sysDictTitleValueTreeDataMap?: Map<string, TreeProps["treeData"]>;
  /*
   * 字典标题编码为key, value为Select组件数据(唯一键是value)
   */
  sysDictTitleValueSelectDataMap?: Map<string, SelectProps["options"]>;
  /*
   * 字典标题编码为key, value为TreeSelect组件数据(唯一键是value)
   */
  sysDictTitleValueTreeSelectDataMap?: Map<string, TreeSelectProps["treeData"]>;

  sysDictTitleIdToNameMap?: Map<string, Map<string, string>>;
  sysDictTitleIdToItemMap?: Map<string, Map<string, SysDictContentVO>>;
  sysDictTitleNameToIdMap?: Map<string, Map<string, string>>;
  sysDictTitleNameToValueMap?: Map<string, Map<string, string | number>>;
  sysDictTitleNameToItemMap?: Map<string, Map<string, SysDictContentVO>>;
  sysDictTitleValueToNameMap?: Map<string, Map<string | number, string>>;
  sysDictTitleValueToItemMap?: Map<string, Map<string | number, SysDictContentVO>>;

  refreshDictData: (
    dictCode: string,
    valueType?: "string" | "number",
  ) => Promise<void>;
  tryRefreshDictData: (
    dictCode: string,
    valueType?: "string" | "number",
  ) => void;

  isNeedRefresh: (dictCode: string) => boolean;
}

export const useSysDictTitleStore = create<SysDictTitleStoreProps>((set, get) => ({
  isLoadingMap: new Map<string, boolean>(),
  refreshInterval: 24 * 60 * 60,
  lastRefreshTimeMap: new Map<string, Date>(),

  sysDictContentVOItemsMap: new Map<string, SysDictContentVO[]>(),

  sysDictTitleIdTreeDataMap: new Map<string, TreeProps["treeData"]>(),
  sysDictTitleIdSelectDataMap: new Map<string, SelectProps["options"]>(),
  sysDictTitleIdTreeSelectDataMap: new Map<string, TreeSelectProps["treeData"]>(),
  sysDictTitleValueTreeDataMap: new Map<string, TreeProps["treeData"]>(),
  sysDictTitleValueSelectDataMap: new Map<string, SelectProps["options"]>(),
  sysDictTitleValueTreeSelectDataMap: new Map<string, TreeSelectProps["treeData"]>(),

  sysDictTitleIdToNameMap: new Map<string, Map<string, string>>(),
  sysDictTitleIdToItemMap: new Map<string, Map<string, SysDictContentVO>>(),
  sysDictTitleNameToIdMap: new Map<string, Map<string, string>>(),
  sysDictTitleNameToValueMap: new Map<string, Map<string, string | number>>(),
  sysDictTitleNameToItemMap: new Map<string, Map<string, SysDictContentVO>>(),
  sysDictTitleValueToNameMap: new Map<string, Map<string | number, string>>(),
  sysDictTitleValueToItemMap: new Map<string, Map<string | number, SysDictContentVO>>(),

  refreshDictData: async (
    dictCode: string,
    valueType?: "string" | "number",
  ) => {
    //刷新数据

    //更新loading状态
    set((state) => {
      const isLoadingMap = new Map(state.isLoadingMap);
      isLoadingMap.set(dictCode, true);

      return {
        isLoadingMap,
      };
    });

    //请求数据
    try {
      const response = await CommonApi.queryTree<SysDictContentVO>(
        sysDictContentOption.apiRootPath,
        {
          dictCode: dictCode,
        },
      );

      const sysDictContentVOItems: SysDictContentVO[] = response.data;

      const sysDictTitleIdTreeData = TreeUtil.GetTreeData<SysDictContentVO>(
        sysDictContentVOItems,
        "name",
        "id",
        "children",
      );
      const sysDictTitleIdSelectData = TreeUtil.GetSelectData<SysDictContentVO>(
        sysDictContentVOItems,
        "name",
        "id",
      );
      const sysDictTitleIdTreeSelectData = TreeUtil.GetTreeSelectData<SysDictContentVO>(
        sysDictContentVOItems,
        "name",
        "id",
        "children",
      );

      const sysDictTitleValueTreeData = TreeUtil.GetTreeData<SysDictContentVO>(
        sysDictContentVOItems,
        "name",
        "value",
        "children",
        valueType,
      );
      const sysDictTitleValueSelectData = TreeUtil.GetSelectData<SysDictContentVO>(
        sysDictContentVOItems,
        "name",
        "value",
        valueType,
      );
      const sysDictTitleValueTreeSelectData =
        TreeUtil.GetTreeSelectData<SysDictContentVO>(
          sysDictContentVOItems,
          "name",
          "value",
          "children",
          valueType,
        );

      //KV映射
      const sysDictTitleIdToName = new Map<string, string>();
      const sysDictTitleIdToItem = new Map<string, SysDictContentVO>();
      const sysDictTitleNameToId = new Map<string, string>();
      const sysDictTitleNameToValue = new Map<string, string | number>();
      const sysDictTitleNameToItem = new Map<string, SysDictContentVO>();
      const sysDictTitleValueToName = new Map<string | number, string>();
      const sysDictTitleValueToItem = new Map<string | number, SysDictContentVO>();
      for (const item of sysDictContentVOItems) {
        const id = item.id;
        const name = item.name;
        const value = valueType == "number" ? Number(item.value) : item.value;
        sysDictTitleIdToName.set(id, name);
        sysDictTitleIdToItem.set(id, item);
        sysDictTitleNameToId.set(name, id);
        sysDictTitleNameToValue.set(name, value);
        sysDictTitleNameToItem.set(name, item);
        sysDictTitleValueToName.set(value, name);
        sysDictTitleValueToItem.set(value, item);
      }

      //更新
      set((state) => {
        const sysDictContentVOItemsMap = new Map(state.sysDictContentVOItemsMap);

        const sysDictTitleIdTreeDataMap = new Map(state.sysDictTitleIdTreeDataMap);
        const sysDictTitleIdSelectDataMap = new Map(state.sysDictTitleIdSelectDataMap);
        const sysDictTitleIdTreeSelectDataMap = new Map(
          state.sysDictTitleIdTreeSelectDataMap,
        );
        const sysDictTitleValueTreeDataMap = new Map(state.sysDictTitleValueTreeDataMap);
        const sysDictTitleValueSelectDataMap = new Map(
          state.sysDictTitleValueSelectDataMap,
        );
        const sysDictTitleValueTreeSelectDataMap = new Map(
          state.sysDictTitleValueTreeSelectDataMap,
        );

        const sysDictTitleIdToNameMap = new Map(state.sysDictTitleIdToNameMap);
        const sysDictTitleIdToItemMap = new Map(state.sysDictTitleIdToItemMap);
        const sysDictTitleNameToIdMap = new Map(state.sysDictTitleNameToIdMap);
        const sysDictTitleNameToValueMap = new Map(state.sysDictTitleNameToValueMap);
        const sysDictTitleNameToItemMap = new Map(state.sysDictTitleNameToItemMap);
        const sysDictTitleValueToNameMap = new Map(state.sysDictTitleValueToNameMap);
        const sysDictTitleValueToItemMap = new Map(state.sysDictTitleValueToItemMap);

        const lastRefreshTimeMap = new Map(state.lastRefreshTimeMap);
        const isLoadingMap = new Map(state.isLoadingMap);

        sysDictContentVOItemsMap.set(dictCode, sysDictContentVOItems);

        sysDictTitleIdTreeDataMap.set(dictCode, sysDictTitleIdTreeData);
        sysDictTitleIdSelectDataMap.set(dictCode, sysDictTitleIdSelectData);
        sysDictTitleIdTreeSelectDataMap.set(dictCode, sysDictTitleIdTreeSelectData);
        sysDictTitleValueTreeDataMap.set(dictCode, sysDictTitleValueTreeData);
        sysDictTitleValueSelectDataMap.set(dictCode, sysDictTitleValueSelectData);
        sysDictTitleValueTreeSelectDataMap.set(dictCode, sysDictTitleValueTreeSelectData);

        sysDictTitleIdToNameMap.set(dictCode, sysDictTitleIdToName);
        sysDictTitleIdToItemMap.set(dictCode, sysDictTitleIdToItem);
        sysDictTitleNameToIdMap.set(dictCode, sysDictTitleNameToId);
        sysDictTitleNameToValueMap.set(dictCode, sysDictTitleNameToValue);
        sysDictTitleNameToItemMap.set(dictCode, sysDictTitleNameToItem);
        sysDictTitleValueToNameMap.set(dictCode, sysDictTitleValueToName);
        sysDictTitleValueToItemMap.set(dictCode, sysDictTitleValueToItem);

        lastRefreshTimeMap.set(dictCode, new Date());
        isLoadingMap.set(dictCode, false);

        return {
          isLoadingMap,
          lastRefreshTimeMap,

          sysDictContentVOItemsMap,

          sysDictTitleIdTreeDataMap,
          sysDictTitleIdSelectDataMap,
          sysDictTitleIdTreeSelectDataMap,
          sysDictTitleValueTreeDataMap,
          sysDictTitleValueSelectDataMap,
          sysDictTitleValueTreeSelectDataMap,

          sysDictTitleIdToNameMap,
          sysDictTitleIdToItemMap,
          sysDictTitleNameToIdMap,
          sysDictTitleNameToValueMap,
          sysDictTitleNameToItemMap,
          sysDictTitleValueToNameMap,
          sysDictTitleValueToItemMap,
        };
      });

      // debug.log("dictCode", dictCode);
    } catch (error) {
      console.error(error);
      //更新loading状态
      set((state) => {
        const isLoadingMap = new Map(state.isLoadingMap);
        isLoadingMap.set(dictCode, false);

        return {
          isLoadingMap,
        };
      });
    }
  },

  tryRefreshDictData: (dictCode: string, valueType?: "string" | "number") => {
    if (get().isNeedRefresh(dictCode)) {
      //刷新数据
      get().refreshDictData(dictCode, valueType);
    }
  },

  isNeedRefresh: (dictCode: string) => {
    if (dictCode == null || dictCode == "") {
      return false;
    }
    if (get().isLoadingMap.get(dictCode) == true) {
      return false;
    }
    if (get().lastRefreshTimeMap.get(dictCode) == undefined) {
      return true;
    } else if (
      Date.now() - get().lastRefreshTimeMap.get(dictCode)!.getTime() >
      get().refreshInterval * 1000
    ) {
      return true;
    }
    if (get().sysDictTitleValueTreeSelectDataMap?.get(dictCode) == undefined) {
      return true;
    }
    return false;
  },
}));

export const sysDictTitleStore = useSysDictTitleStore.getState();
