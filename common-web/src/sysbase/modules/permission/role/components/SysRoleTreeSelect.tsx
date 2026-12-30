import { TreeSelect } from "antd";
import type { TreeSelectProps } from "antd";
import { useSysRoleStore } from "../stores/SysRoleStore";
import { useEffect } from "react";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";

interface SysRoleTreeSelectProps extends TreeSelectProps {
  showRootNode?: boolean;
}

export function SysRoleTreeSelect(props: SysRoleTreeSelectProps) {
  const { showRootNode = false, ...treeSelectProps } = props;
  const isLoading = useSysRoleStore((state) => state.isLoading);
  const sysRoleTreeData = useSysRoleStore(
    (state) => state.sysRoleTreeSelectData,
  );
  const tryRefreshRoleData = useSysRoleStore(
    (state) => state.tryRefreshRoleData,
  );

  useEffect(() => {
    tryRefreshRoleData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <TreeSelect
      {...treeSelectProps}
      treeData={
        showRootNode
          ? TreeUtil.GetTreeSelectWithRootNode(
              sysRoleTreeData,
              "string",
              "根角色",
              "-1",
              "-1",
            )
          : sysRoleTreeData
      }
      loading={isLoading}
    />
  );
}
