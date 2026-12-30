import { Tag, type TreeProps, type TreeSelectProps } from "antd";
import type { FunctionPermissionVO } from "../types/FunctionPermissionVO";
import { DictTitleEnum } from "@/sysbase/modules/system/dict/title/types/DictTitleEnum";
import { DictTitleText } from "@/sysbase/modules/system/dict/title/components/DictTitleText";
import { Icon } from "@/sysbase/common/components/Icon";

export class FunctionPermissionUtil {
  private static contentNode(item: FunctionPermissionVO) {
    return (
      <>
        <div style={{ display: "flex", alignItems: "center" }}>
          <Icon icon={item.icon} size={16} />
          <span style={{ paddingLeft: 6, paddingRight: 8 }}>{item.name}</span>
          <Tag
            color={FunctionPermissionUtil.GetTagStyle(item).color}
            variant={FunctionPermissionUtil.GetTagStyle(item).variants}
          >
            <DictTitleText
              dictCode={DictTitleEnum.PermissionType}
              dictValue={item.type}
            />
          </Tag>
        </div>
      </>
    );
  }

  /**
   * 合成TreeSelect组件数据
   */
  public static GetTreeSelectData(
    functionPermissionVOItems: FunctionPermissionVO[],
  ): TreeSelectProps["treeData"] {
    return functionPermissionVOItems.map((item) => {
      return {
        title: FunctionPermissionUtil.contentNode(item),
        value: item.id,
        key: item.id,
        children:
          item.children && item.children.length > 0
            ? FunctionPermissionUtil.GetTreeSelectData(item.children)
            : undefined,
      };
    });
  }

  /**
   * 合成Tree组件数据
   */
  public static GetTreeData(
    functionPermissionVOItems: FunctionPermissionVO[],
  ): TreeProps["treeData"] {
    return functionPermissionVOItems.map((item) => {
      return {
        title: FunctionPermissionUtil.contentNode(item),
        value: item.id,
        key: item.id,
        children:
          item.children && item.children.length > 0
            ? FunctionPermissionUtil.GetTreeData(item.children)
            : undefined,
      };
    });
  }

  /**
   * 获取Tag组件样式
   */
  public static GetTagStyle(item: FunctionPermissionVO) {
    let color: string = "blue";
    const variants: "filled" | "solid" | "outlined" = "solid"; //["filled", "solid", "outlined"];

    if (item.type == "Dir") {
      color = "orange";
      // variants = "filled";
    }

    return {
      color,
      variants,
    };
  }
}
