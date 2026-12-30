import { TreeSelect } from "antd";
import type { TreeSelectProps } from "antd";
import { useDictTitleStore } from "../stores/DictTitleStore";
import { useEffect } from "react";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";

export interface DictTitleTreeSelectProps extends TreeSelectProps {
  dictCode: string;
  valueKey?: "value" | "id";
  valueType?: "string" | "number";
  showRootNode?: boolean;
}

export function DictTitleTreeSelect(props: DictTitleTreeSelectProps) {
  const {
    dictCode,
    valueKey = "value",
    valueType = "string",
    showRootNode = false,
    ...treeSelectProps
  } = props;

  const isLoading = useDictTitleStore((state) =>
    state.isLoadingMap.get(dictCode),
  );
  const tryRefreshDictData = useDictTitleStore(
    (state) => state.tryRefreshDictData,
  );
  const dictTitleIdTreeSelectData = useDictTitleStore((state) =>
    state.dictTitleIdTreeSelectDataMap?.get(dictCode),
  );
  const dictTitleValueTreeSelectData = useDictTitleStore((state) =>
    state.dictTitleValueTreeSelectDataMap?.get(dictCode),
  );

  useEffect(() => {
    tryRefreshDictData(dictCode, valueType);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const treeSelectData =
    valueKey == "id" ? dictTitleIdTreeSelectData : dictTitleValueTreeSelectData;

  return (
    <TreeSelect
      {...treeSelectProps}
      treeData={
        showRootNode
          ? TreeUtil.GetTreeSelectWithRootNode(
              treeSelectData,
              valueType,
              "根字典内容",
              "-1",
              "-1",
            )
          : treeSelectData
      }
      loading={isLoading}
    />
  );
}
