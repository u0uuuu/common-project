import { TreeSelect } from "antd";
import type { TreeSelectProps } from "antd";
import { useSysModulePermissionStore } from "../stores/SysModulePermissionStore";
import { useEffect } from "react";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";

interface SysModulePermissionTreeSelectProps extends TreeSelectProps {
  showRootNode?: boolean;
}

export function SysModulePermissionTreeSelect(
  props: SysModulePermissionTreeSelectProps,
) {
  const { showRootNode = false, ...treeSelectProps } = props;
  const isLoading = useSysModulePermissionStore((state) => state.isLoading);
  const sysModulePermissionTreeSelectData = useSysModulePermissionStore(
    (state) => state.sysModulePermissionTreeSelectData,
  );
  const tryRefreshModulePermissionData = useSysModulePermissionStore(
    (state) => state.tryRefreshModulePermissionData,
  );

  useEffect(() => {
    tryRefreshModulePermissionData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <TreeSelect
      {...treeSelectProps}
      treeData={
        showRootNode
          ? TreeUtil.GetTreeSelectWithRootNode(
              sysModulePermissionTreeSelectData,
              "string",
              "根节点",
              "-1",
              "-1",
            )
          : sysModulePermissionTreeSelectData
      }
      loading={isLoading}
    />
  );
}
