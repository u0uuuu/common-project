import { Tag, type TreeProps, type TreeSelectProps } from "antd";
import type { SysModulePermissionVO } from "../types/SysModulePermissionVO";
import { SysDictTitleEnum } from "@/sysbase/modules/system/dict/title/types/SysDictTitleEnum";
import { SysDictTitleText } from "@/sysbase/modules/system/dict/title/components/SysDictTitleText";
import { Icon } from "@/sysbase/common/components/Icon";

export class SysModulePermissionUtil {
  private static contentNode(item: SysModulePermissionVO) {
    return (
      <>
        <div style={{ display: "flex", alignItems: "center" }}>
          <Icon icon={item.icon} size={16} />
          <span style={{ paddingLeft: 6, paddingRight: 8 }}>{item.name}</span>
          <Tag
            color={SysModulePermissionUtil.GetTagStyle(item).color}
            variant={SysModulePermissionUtil.GetTagStyle(item).variants}
          >
            <SysDictTitleText
              dictCode={SysDictTitleEnum.PermissionType}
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
    sysModulePermissionVOItems: SysModulePermissionVO[],
  ): TreeSelectProps["treeData"] {
    return sysModulePermissionVOItems.map((item) => {
      return {
        title: SysModulePermissionUtil.contentNode(item),
        value: item.id,
        key: item.id,
        children:
          item.children && item.children.length > 0
            ? SysModulePermissionUtil.GetTreeSelectData(item.children)
            : undefined,
      };
    });
  }

  /**
   * 合成Tree组件数据
   */
  public static GetTreeData(
    sysModulePermissionVOItems: SysModulePermissionVO[],
  ): TreeProps["treeData"] {
    return sysModulePermissionVOItems.map((item) => {
      return {
        title: SysModulePermissionUtil.contentNode(item),
        value: item.id,
        key: item.id,
        children:
          item.children && item.children.length > 0
            ? SysModulePermissionUtil.GetTreeData(item.children)
            : undefined,
      };
    });
  }

  /**
   * 获取Tag组件样式
   */
  public static GetTagStyle(item: SysModulePermissionVO) {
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
