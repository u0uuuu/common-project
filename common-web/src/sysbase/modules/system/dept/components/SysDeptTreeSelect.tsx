import { TreeSelect } from "antd";
import type { TreeSelectProps } from "antd";
import { useSysDeptStore } from "../stores/SysDeptStore";
import { useEffect } from "react";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";

interface SysDeptTreeSelectProps extends Omit<
  TreeSelectProps,
  | "value"
  | "defaultValue"
  | "onChange"
  | "multiple"
  | "labelInValue"
  | "treeCheckable"
> {
  showRootNode?: boolean;
  value?: string[];
  onChange?: (value: string[]) => void;
}

export function SysDeptTreeSelect(props: SysDeptTreeSelectProps) {
  const {
    showRootNode = false,
    treeCheckStrictly = false,
    value = [],
    onChange,
    ...treeSelectProps
  } = props;

  const isLoading = useSysDeptStore((state) => state.isLoading);
  const sysDeptTreeData = useSysDeptStore(
    (state) => state.sysDeptTreeSelectData,
  );
  const tryRefreshDeptData = useSysDeptStore(
    (state) => state.tryRefreshDeptData,
  );

  useEffect(() => {
    tryRefreshDeptData();
  }, [tryRefreshDeptData]);

  return (
    <TreeSelect
      {...treeSelectProps}
      multiple={true}
      treeCheckable={true}
      treeCheckStrictly={treeCheckStrictly}
      labelInValue={treeCheckStrictly}
      treeData={
        showRootNode
          ? TreeUtil.GetTreeSelectWithRootNode(
              sysDeptTreeData,
              "string",
              "根部门",
              "-1",
              "-1",
            )
          : sysDeptTreeData
      }
      loading={isLoading}
      value={treeCheckStrictly ? value.map((item) => ({ value: item })) : value}
      onChange={(values) => {
        const result = (values ?? []).map(
          (item: string | { value: string }) => {
            return typeof item === "object" ? item.value : item;
          },
        );
        onChange?.(result);
      }}
    />
  );
}
