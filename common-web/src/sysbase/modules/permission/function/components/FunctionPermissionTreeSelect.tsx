import { TreeSelect } from "antd";
import type { TreeSelectProps } from "antd";
import { useFunctionPermissionStore } from "../stores/FunctionPermissionStore";
import { useEffect } from "react";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";

interface FunctionPermissionTreeSelectProps extends TreeSelectProps {
  showRootNode?: boolean;
}

export function FunctionPermissionTreeSelect(
  props: FunctionPermissionTreeSelectProps,
) {
  const { showRootNode = false, ...treeSelectProps } = props;
  const isLoading = useFunctionPermissionStore((state) => state.isLoading);
  const functionPermissionTreeSelectData = useFunctionPermissionStore(
    (state) => state.functionPermissionTreeSelectData,
  );
  const tryRefreshFunctionPermissionData = useFunctionPermissionStore(
    (state) => state.tryRefreshFunctionPermissionData,
  );

  useEffect(() => {
    tryRefreshFunctionPermissionData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <TreeSelect
      {...treeSelectProps}
      treeData={
        showRootNode
          ? TreeUtil.GetTreeSelectWithRootNode(
              functionPermissionTreeSelectData,
              "string",
              "根节点",
              "-1",
              "-1",
            )
          : functionPermissionTreeSelectData
      }
      loading={isLoading}
    />
  );
}
