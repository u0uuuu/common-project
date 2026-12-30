import type { SelectProps, TreeProps, TreeSelectProps } from "antd";
import { create } from "zustand";
import type { DictContentVO } from "../../content/types/DictContentVO";
import { dictContentOption } from "../../content/options/DictContentOption";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";
import { CommonApi } from "@/sysbase/common/api/CommonApi";
// import { debug } from "@/sysbase/common/utils/Debug";

interface DictTitleStoreProps {
  isLoadingMap: Map<string, boolean>;
  refreshInterval: number;
  lastRefreshTimeMap: Map<string, Date>;

  /*
   * 字典标题编码为key, value为字典内容列表
   */
  dictContentVOItemsMap?: Map<string, DictContentVO[]>;

  /*
   * 字典标题编码为key, value为Tree组件数据(唯一键是id)
   */
  dictTitleIdTreeDataMap?: Map<string, TreeProps["treeData"]>;
  /*
   * 字典标题编码为key, value为Select组件数据(唯一键是id)
   */
  dictTitleIdSelectDataMap?: Map<string, SelectProps["options"]>;
  /*
   * 字典标题编码为key, value为TreeSelect组件数据(唯一键是id)
   */
  dictTitleIdTreeSelectDataMap?: Map<string, TreeSelectProps["treeData"]>;
  /*
   * 字典标题编码为key, value为Tree组件数据(唯一键是value)
   */
  dictTitleValueTreeDataMap?: Map<string, TreeProps["treeData"]>;
  /*
   * 字典标题编码为key, value为Select组件数据(唯一键是value)
   */
  dictTitleValueSelectDataMap?: Map<string, SelectProps["options"]>;
  /*
   * 字典标题编码为key, value为TreeSelect组件数据(唯一键是value)
   */
  dictTitleValueTreeSelectDataMap?: Map<string, TreeSelectProps["treeData"]>;

  dictTitleIdToNameMap?: Map<string, Map<string, string>>;
  dictTitleIdToItemMap?: Map<string, Map<string, DictContentVO>>;
  dictTitleNameToIdMap?: Map<string, Map<string, string>>;
  dictTitleNameToValueMap?: Map<string, Map<string, string | number>>;
  dictTitleNameToItemMap?: Map<string, Map<string, DictContentVO>>;
  dictTitleValueToNameMap?: Map<string, Map<string | number, string>>;
  dictTitleValueToItemMap?: Map<string, Map<string | number, DictContentVO>>;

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

export const useDictTitleStore = create<DictTitleStoreProps>((set, get) => ({
  isLoadingMap: new Map<string, boolean>(),
  refreshInterval: 24 * 60 * 60,
  lastRefreshTimeMap: new Map<string, Date>(),

  dictContentVOItemsMap: new Map<string, DictContentVO[]>(),

  dictTitleIdTreeDataMap: new Map<string, TreeProps["treeData"]>(),
  dictTitleIdSelectDataMap: new Map<string, SelectProps["options"]>(),
  dictTitleIdTreeSelectDataMap: new Map<string, TreeSelectProps["treeData"]>(),
  dictTitleValueTreeDataMap: new Map<string, TreeProps["treeData"]>(),
  dictTitleValueSelectDataMap: new Map<string, SelectProps["options"]>(),
  dictTitleValueTreeSelectDataMap: new Map<string, TreeSelectProps["treeData"]>(),

  dictTitleIdToNameMap: new Map<string, Map<string, string>>(),
  dictTitleIdToItemMap: new Map<string, Map<string, DictContentVO>>(),
  dictTitleNameToIdMap: new Map<string, Map<string, string>>(),
  dictTitleNameToValueMap: new Map<string, Map<string, string | number>>(),
  dictTitleNameToItemMap: new Map<string, Map<string, DictContentVO>>(),
  dictTitleValueToNameMap: new Map<string, Map<string | number, string>>(),
  dictTitleValueToItemMap: new Map<string, Map<string | number, DictContentVO>>(),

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
      const response = await CommonApi.queryTree<DictContentVO>(
        dictContentOption.apiRootPath,
        {
          dictCode: dictCode,
        },
      );

      const dictContentVOItems: DictContentVO[] = response.data;

      const dictTitleIdTreeData = TreeUtil.GetTreeData<DictContentVO>(
        dictContentVOItems,
        "name",
        "id",
        "children",
      );
      const dictTitleIdSelectData = TreeUtil.GetSelectData<DictContentVO>(
        dictContentVOItems,
        "name",
        "id",
      );
      const dictTitleIdTreeSelectData = TreeUtil.GetTreeSelectData<DictContentVO>(
        dictContentVOItems,
        "name",
        "id",
        "children",
      );

      const dictTitleValueTreeData = TreeUtil.GetTreeData<DictContentVO>(
        dictContentVOItems,
        "name",
        "value",
        "children",
        valueType,
      );
      const dictTitleValueSelectData = TreeUtil.GetSelectData<DictContentVO>(
        dictContentVOItems,
        "name",
        "value",
        valueType,
      );
      const dictTitleValueTreeSelectData =
        TreeUtil.GetTreeSelectData<DictContentVO>(
          dictContentVOItems,
          "name",
          "value",
          "children",
          valueType,
        );

      //KV映射
      const dictTitleIdToName = new Map<string, string>();
      const dictTitleIdToItem = new Map<string, DictContentVO>();
      const dictTitleNameToId = new Map<string, string>();
      const dictTitleNameToValue = new Map<string, string | number>();
      const dictTitleNameToItem = new Map<string, DictContentVO>();
      const dictTitleValueToName = new Map<string | number, string>();
      const dictTitleValueToItem = new Map<string | number, DictContentVO>();
      for (const item of dictContentVOItems) {
        const id = item.id;
        const name = item.name;
        const value = valueType == "number" ? Number(item.value) : item.value;
        dictTitleIdToName.set(id, name);
        dictTitleIdToItem.set(id, item);
        dictTitleNameToId.set(name, id);
        dictTitleNameToValue.set(name, value);
        dictTitleNameToItem.set(name, item);
        dictTitleValueToName.set(value, name);
        dictTitleValueToItem.set(value, item);
      }

      //更新
      set((state) => {
        const dictContentVOItemsMap = new Map(state.dictContentVOItemsMap);

        const dictTitleIdTreeDataMap = new Map(state.dictTitleIdTreeDataMap);
        const dictTitleIdSelectDataMap = new Map(state.dictTitleIdSelectDataMap);
        const dictTitleIdTreeSelectDataMap = new Map(
          state.dictTitleIdTreeSelectDataMap,
        );
        const dictTitleValueTreeDataMap = new Map(state.dictTitleValueTreeDataMap);
        const dictTitleValueSelectDataMap = new Map(
          state.dictTitleValueSelectDataMap,
        );
        const dictTitleValueTreeSelectDataMap = new Map(
          state.dictTitleValueTreeSelectDataMap,
        );

        const dictTitleIdToNameMap = new Map(state.dictTitleIdToNameMap);
        const dictTitleIdToItemMap = new Map(state.dictTitleIdToItemMap);
        const dictTitleNameToIdMap = new Map(state.dictTitleNameToIdMap);
        const dictTitleNameToValueMap = new Map(state.dictTitleNameToValueMap);
        const dictTitleNameToItemMap = new Map(state.dictTitleNameToItemMap);
        const dictTitleValueToNameMap = new Map(state.dictTitleValueToNameMap);
        const dictTitleValueToItemMap = new Map(state.dictTitleValueToItemMap);

        const lastRefreshTimeMap = new Map(state.lastRefreshTimeMap);
        const isLoadingMap = new Map(state.isLoadingMap);

        dictContentVOItemsMap.set(dictCode, dictContentVOItems);

        dictTitleIdTreeDataMap.set(dictCode, dictTitleIdTreeData);
        dictTitleIdSelectDataMap.set(dictCode, dictTitleIdSelectData);
        dictTitleIdTreeSelectDataMap.set(dictCode, dictTitleIdTreeSelectData);
        dictTitleValueTreeDataMap.set(dictCode, dictTitleValueTreeData);
        dictTitleValueSelectDataMap.set(dictCode, dictTitleValueSelectData);
        dictTitleValueTreeSelectDataMap.set(dictCode, dictTitleValueTreeSelectData);

        dictTitleIdToNameMap.set(dictCode, dictTitleIdToName);
        dictTitleIdToItemMap.set(dictCode, dictTitleIdToItem);
        dictTitleNameToIdMap.set(dictCode, dictTitleNameToId);
        dictTitleNameToValueMap.set(dictCode, dictTitleNameToValue);
        dictTitleNameToItemMap.set(dictCode, dictTitleNameToItem);
        dictTitleValueToNameMap.set(dictCode, dictTitleValueToName);
        dictTitleValueToItemMap.set(dictCode, dictTitleValueToItem);

        lastRefreshTimeMap.set(dictCode, new Date());
        isLoadingMap.set(dictCode, false);

        return {
          isLoadingMap,
          lastRefreshTimeMap,

          dictContentVOItemsMap,

          dictTitleIdTreeDataMap,
          dictTitleIdSelectDataMap,
          dictTitleIdTreeSelectDataMap,
          dictTitleValueTreeDataMap,
          dictTitleValueSelectDataMap,
          dictTitleValueTreeSelectDataMap,

          dictTitleIdToNameMap,
          dictTitleIdToItemMap,
          dictTitleNameToIdMap,
          dictTitleNameToValueMap,
          dictTitleNameToItemMap,
          dictTitleValueToNameMap,
          dictTitleValueToItemMap,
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
    if (get().dictTitleValueTreeSelectDataMap?.get(dictCode) == undefined) {
      return true;
    }
    return false;
  },
}));

export const dictTitleStore = useDictTitleStore.getState();
