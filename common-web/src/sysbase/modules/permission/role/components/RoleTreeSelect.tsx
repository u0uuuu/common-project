import { TreeSelect } from "antd";
import type { TreeSelectProps } from "antd";
import { useRoleStore } from "../stores/RoleStore";
import { useEffect } from "react";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";

interface RoleTreeSelectProps extends TreeSelectProps {
  showRootNode?: boolean;
}

export function RoleTreeSelect(props: RoleTreeSelectProps) {
  const { showRootNode = false, ...treeSelectProps } = props;
  const isLoading = useRoleStore((state) => state.isLoading);
  const roleTreeData = useRoleStore(
    (state) => state.roleTreeSelectData,
  );
  const tryRefreshRoleData = useRoleStore(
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
              roleTreeData,
              "string",
              "根角色",
              "-1",
              "-1",
            )
          : roleTreeData
      }
      loading={isLoading}
    />
  );
}
