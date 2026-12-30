import { Tree } from "antd";
import type { TreeProps } from "antd";
import { useDictTitleStore } from "../stores/DictTitleStore";
import { useEffect } from "react";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";

export interface DictTitleTreeProps extends TreeProps {
  dictCode: string;
  valueKey?: "value" | "id";
  valueType?: "string" | "number";
  showRootNode?: boolean;
}

export function DictTitleTree(props: DictTitleTreeProps) {
  const {
    dictCode,
    valueKey = "value",
    valueType = "string",
    showRootNode = false,
    ...TreeProps
  } = props;

  const tryRefreshDictData = useDictTitleStore(
    (state) => state.tryRefreshDictData,
  );
  const dictTitleIdTreeData = useDictTitleStore((state) =>
    state.dictTitleIdTreeDataMap?.get(dictCode),
  );
  const dictTitleValueTreeData = useDictTitleStore((state) =>
    state.dictTitleValueTreeDataMap?.get(dictCode),
  );

  useEffect(() => {
    tryRefreshDictData(dictCode, valueType);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const treeData = valueKey == "id" ? dictTitleIdTreeData : dictTitleValueTreeData;

  return (
    <Tree
      {...TreeProps}
      treeData={
        showRootNode
          ? TreeUtil.GetTreeWithRootNode(treeData, "根字典内容", "-1")
          : treeData
      }
    />
  );
}
