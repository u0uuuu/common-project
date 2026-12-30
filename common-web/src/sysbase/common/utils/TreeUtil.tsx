import type { SelectProps, TreeProps, TreeSelectProps } from "antd";
import { Icon } from "../components/Icon";

export class TreeUtil {
  /**
   * 获取添加根节点后的Tree组件数据
   */
  public static GetTreeWithRootNode(
    items?: TreeProps["treeData"],
    rootNodeTitle?: string,
    rootNodeKey?: string,
  ): TreeProps["treeData"] {
    const showRootNodeTitle = rootNodeTitle ?? "根节点";
    const showRootNodeKey = rootNodeKey ?? "-1";

    return [
      {
        icon: <Icon icon={"123"} />,
        title: showRootNodeTitle,
        key: showRootNodeKey,
        children: items,
      },
    ];
  }

  /**
   * 获取添加根节点后的TreeSelect组件数据
   */
  public static GetTreeSelectWithRootNode(
    items?: TreeSelectProps["treeData"],
    valueType?: "string" | "number",
    rootNodeTitle?: string,
    rootNodeValue?: string,
    rootNodeKey?: string,
  ): TreeSelectProps["treeData"] {
    const showRootNodeTitle = rootNodeTitle ?? "根节点";
    const showRootNodeValue = rootNodeValue ?? "-1";
    const showRootNodeKey = rootNodeKey ?? "-1";

    return [
      {
        icon: <Icon icon={"123"} />,
        title: showRootNodeTitle,
        value:
          valueType === "number"
            ? Number(showRootNodeValue)
            : showRootNodeValue,
        key: showRootNodeKey,
        children: items,
      },
    ];
  }

  /**
   * 获取Tree组件数据
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public static GetTreeData<T extends Record<string, any>>(
    items: T[],
    titleKey: keyof T,
    valueKey: keyof T,
    childrenKey: keyof T,
    valueType?: "string" | "number",
  ): TreeProps["treeData"] {
    return items.map((item) => {
      const children = item[childrenKey] as T[] | undefined;

      return {
        icon: <Icon icon={"123"} />,
        title: item[titleKey],
        key: valueType === "number" ? Number(item[valueKey]) : item[valueKey],
        children:
          children && children.length > 0
            ? TreeUtil.GetTreeData(children, titleKey, valueKey, childrenKey)
            : undefined,
      };
    });
  }

  /**
   * 获取Select组件数据
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public static GetSelectData<T extends Record<string, any>>(
    items: T[],
    labelKey: keyof T,
    valueKey: keyof T,
    valueType?: "string" | "number",
  ): SelectProps["options"] {
    return items.map((item) => {
      return {
        icon: <Icon icon={"123"} />,
        label: item[labelKey],
        value: valueType === "number" ? Number(item[valueKey]) : item[valueKey],
      };
    });
  }

  /**
   * 获取TreeSelect组件数据
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public static GetTreeSelectData<T extends Record<string, any>>(
    items: T[],
    titleKey: keyof T,
    valueKey: keyof T,
    childrenKey: keyof T,
    valueType?: "string" | "number",
  ): TreeSelectProps["treeData"] {
    return items.map((item) => {
      const children = item[childrenKey] as T[] | undefined;

      return {
        icon: <Icon icon={"123"} />,
        title: item[titleKey],
        value: valueType === "number" ? Number(item[valueKey]) : item[valueKey],
        key: valueType === "number" ? Number(item[valueKey]) : item[valueKey],
        children:
          children && children.length > 0
            ? TreeUtil.GetTreeSelectData(
                children,
                titleKey,
                valueKey,
                childrenKey,
              )
            : undefined,
      };
    });
  }
}
