import { TreeSelect } from "antd";
import type { TreeSelectProps } from "antd";
import { useRoleStore } from "../stores/RoleStore";
import { useEffect, useMemo } from "react";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";
import type { UserRole } from "../../../system/user/types/UserRole";

interface RoleTreeSelectProps extends Omit<
  TreeSelectProps,
  "value" | "onChange"
> {
  showRootNode?: boolean;

  /**
   * Form绑定值
   */
  value?: UserRole[];

  /**
   * Form值变化
   */
  onChange?: (value: UserRole[]) => void;
}

export function UserRoleTreeSelect(props: RoleTreeSelectProps) {
  const {
    showRootNode = false,
    value = [],
    onChange,
    ...treeSelectProps
  } = props;

  const isLoading = useRoleStore((state) => state.isLoading);

  const roleTreeSelectData = useRoleStore(
    (state) => state.roleTreeSelectData,
  );

  const tryRefreshRoleData = useRoleStore(
    (state) => state.tryRefreshRoleData,
  );

  useEffect(() => {
    tryRefreshRoleData();
  }, [tryRefreshRoleData]);

  const roleIds = useMemo(() => {
    return value.map((item) => item.roleId);
  }, [value]);

  const handleChange = (ids: string[]) => {
    const roles = ids.map((id) => {
      const role = roleTreeSelectData?.find((item) => item.value === id);

      return {
        roleId: id,
        roleName: String(role?.title ?? ""),
      };
    });

    onChange?.(roles);
  };

  return (
    <TreeSelect
      {...treeSelectProps}
      value={roleIds}
      onChange={handleChange}
      treeData={
        showRootNode
          ? TreeUtil.GetTreeSelectWithRootNode(
              roleTreeSelectData,
              "string",
              "根角色",
              "-1",
              "-1",
            )
          : roleTreeSelectData
      }
      loading={isLoading}
      treeCheckable
    />
  );
}
