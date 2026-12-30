import { Tag } from "antd";
import type { DictTitleStyleProps } from "./DictTitleStyleNone";
import { Icon } from "@/sysbase/common/components/Icon";

export function DictTitleStyle1(props: DictTitleStyleProps) {
  const {
    value,
    icon = undefined,
    iconSize = 20,
    style,
    color = "blue",
  } = props;
  return (
    <Tag
      color={color}
      variant="solid"
      style={{
        width: "fit-content",
        padding: "4px 8px",
        display: "flex",
        alignItems: "center",
        gap: 0,
      }}
    >
      {icon && <Icon icon={icon} size={iconSize} />}
      <span style={{ ...style }}>{value}</span>
    </Tag>
  );
}
