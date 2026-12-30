import { TreeSelect } from "antd";
import type { TreeSelectProps } from "antd";
import { useDeptStore } from "../stores/DeptStore";
import { useEffect } from "react";
import { TreeUtil } from "@/sysbase/common/utils/TreeUtil";

interface DeptTreeSelectProps extends Omit<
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

export function DeptTreeSelect(props: DeptTreeSelectProps) {
  const {
    showRootNode = false,
    treeCheckStrictly = false,
    value = [],
    onChange,
    ...treeSelectProps
  } = props;

  const isLoading = useDeptStore((state) => state.isLoading);
  const deptTreeData = useDeptStore(
    (state) => state.deptTreeSelectData,
  );
  const tryRefreshDeptData = useDeptStore(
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
              deptTreeData,
              "string",
              "根部门",
              "-1",
              "-1",
            )
          : deptTreeData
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
