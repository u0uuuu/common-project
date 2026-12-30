import { TreeSelect } from "antd";
import type { TreeSelectProps } from "antd";
import { useSysRoleStore } from "../stores/SysRoleStore";
import { useEffect, useMemo } from "react";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";
import type { SysUserRole } from "../../../system/user/types/SysUserRole";

interface SysRoleTreeSelectProps extends Omit<
  TreeSelectProps,
  "value" | "onChange"
> {
  showRootNode?: boolean;

  /**
   * Form绑定值
   */
  value?: SysUserRole[];

  /**
   * Form值变化
   */
  onChange?: (value: SysUserRole[]) => void;
}

export function SysUserRoleTreeSelect(props: SysRoleTreeSelectProps) {
  const {
    showRootNode = false,
    value = [],
    onChange,
    ...treeSelectProps
  } = props;

  const isLoading = useSysRoleStore((state) => state.isLoading);

  const sysRoleTreeSelectData = useSysRoleStore(
    (state) => state.sysRoleTreeSelectData,
  );

  const tryRefreshRoleData = useSysRoleStore(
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
      const role = sysRoleTreeSelectData?.find((item) => item.value === id);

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
              sysRoleTreeSelectData,
              "string",
              "根角色",
              "-1",
              "-1",
            )
          : sysRoleTreeSelectData
      }
      loading={isLoading}
      treeCheckable
    />
  );
}
