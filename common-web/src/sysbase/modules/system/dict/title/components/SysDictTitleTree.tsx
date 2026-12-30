import { Tree } from "antd";
import type { TreeProps } from "antd";
import { useSysDictTitleStore } from "../stores/SysDictTitleStore";
import { useEffect } from "react";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";

export interface SysDictTitleTreeProps extends TreeProps {
  dictCode: string;
  valueKey?: "value" | "id";
  valueType?: "string" | "number";
  showRootNode?: boolean;
}

export function SysDictTitleTree(props: SysDictTitleTreeProps) {
  const {
    dictCode,
    valueKey = "value",
    valueType = "string",
    showRootNode = false,
    ...TreeProps
  } = props;

  const tryRefreshDictData = useSysDictTitleStore(
    (state) => state.tryRefreshDictData,
  );
  const sysDictTitleIdTreeData = useSysDictTitleStore((state) =>
    state.sysDictTitleIdTreeDataMap?.get(dictCode),
  );
  const sysDictTitleValueTreeData = useSysDictTitleStore((state) =>
    state.sysDictTitleValueTreeDataMap?.get(dictCode),
  );

  useEffect(() => {
    tryRefreshDictData(dictCode, valueType);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const treeData = valueKey == "id" ? sysDictTitleIdTreeData : sysDictTitleValueTreeData;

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
