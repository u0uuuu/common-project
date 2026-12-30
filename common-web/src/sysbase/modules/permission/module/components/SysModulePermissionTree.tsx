import { Tag, Tree } from "antd";
import type { TreeProps } from "antd";
import { useSysModulePermissionStore } from "../stores/SysModulePermissionStore";
import { useEffect, useState } from "react";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";
import type { DataNode } from "antd/es/tree";
interface SysModulePermissionTreeProps extends Omit<
  TreeProps,
  "checkedKeys" | "onCheck"
> {
  value?: string[];
  onChange?: (value: string[]) => void;
  showRootNode?: boolean;
}
export function SysModulePermissionTree(props: SysModulePermissionTreeProps) {
  const { value, onChange, showRootNode = false, ...treeProps } = props;
  const sysModulePermissionTreeData = useSysModulePermissionStore(
    (state) => state.sysModulePermissionTreeData,
  );
  const tryRefreshModulePermissionData = useSysModulePermissionStore(
    (state) => state.tryRefreshModulePermissionData,
  );
  const [checkStrictly, setCheckStrictly] = useState(true);
  useEffect(() => {
    tryRefreshModulePermissionData();
  }, [tryRefreshModulePermissionData]);
  // 递归获取所有key
  const getAllKeys = (data: DataNode[]): string[] => {
    return data.flatMap((item) => [
      String(item.key),
      ...getAllKeys(item.children ?? []),
    ]);
  };
  // 当前勾选节点
  const checkedKeys = (value ?? []).map(String);
  // 所有节点
  const allKeys = getAllKeys(sysModulePermissionTreeData ?? []);
  // 是否全选
  const checked =
    allKeys.length > 0 && allKeys.every((key) => checkedKeys.includes(key));
  return (
    <>
      <Tag.CheckableTag
        checked={checked}
        onChange={(checked) => {
          onChange?.(checked ? allKeys : []);
        }}
      >
        全选
      </Tag.CheckableTag>
      <Tag.CheckableTag
        checked={!checkStrictly}
        onChange={(checked) => {
          setCheckStrictly(!checked);
        }}
      >
        父子连选
      </Tag.CheckableTag>
      <Tree
        {...treeProps}
        checkStrictly={checkStrictly}
        checkable
        checkedKeys={checkedKeys}
        onCheck={(checkedKeys) => {
          const keys = Array.isArray(checkedKeys)
            ? checkedKeys
            : checkedKeys.checked;
          onChange?.(
            keys.map(String).filter((key) => !showRootNode || key !== "-1"),
          );
        }}
        treeData={
          showRootNode
            ? TreeUtil.GetTreeWithRootNode(
                sysModulePermissionTreeData,
                "根节点",
                "-1",
              )
            : sysModulePermissionTreeData
        }
      />
    </>
  );
}
