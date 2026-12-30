import { TreeSelect } from "antd";
import type { TreeSelectProps } from "antd";
import { useSysDictTitleStore } from "../stores/SysDictTitleStore";
import { useEffect } from "react";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";

export interface SysDictTitleTreeSelectProps extends TreeSelectProps {
  dictCode: string;
  valueKey?: "value" | "id";
  valueType?: "string" | "number";
  showRootNode?: boolean;
}

export function SysDictTitleTreeSelect(props: SysDictTitleTreeSelectProps) {
  const {
    dictCode,
    valueKey = "value",
    valueType = "string",
    showRootNode = false,
    ...treeSelectProps
  } = props;

  const isLoading = useSysDictTitleStore((state) =>
    state.isLoadingMap.get(dictCode),
  );
  const tryRefreshDictData = useSysDictTitleStore(
    (state) => state.tryRefreshDictData,
  );
  const sysDictTitleIdTreeSelectData = useSysDictTitleStore((state) =>
    state.sysDictTitleIdTreeSelectDataMap?.get(dictCode),
  );
  const sysDictTitleValueTreeSelectData = useSysDictTitleStore((state) =>
    state.sysDictTitleValueTreeSelectDataMap?.get(dictCode),
  );

  useEffect(() => {
    tryRefreshDictData(dictCode, valueType);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const treeSelectData =
    valueKey == "id" ? sysDictTitleIdTreeSelectData : sysDictTitleValueTreeSelectData;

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
