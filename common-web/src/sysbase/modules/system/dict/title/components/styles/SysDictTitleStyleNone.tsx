import { Icon } from "@/sysbase/common/components/Icon";

export interface SysDictTitleStyleProps {
  value: string;
  icon?: string;
  iconSize?: number;
  color?: string;
  style?: React.CSSProperties;
}

export function SysDictTitleStyleNone(props: SysDictTitleStyleProps) {
  const {
    value,
    icon = undefined,
    iconSize = 20,
    style = {},
    color = "black",
  } = props;
  return (
    <>
      {icon ? (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {icon && <Icon icon={icon} size={iconSize} />}
          <span style={{ ...style, color }}>{value}</span>
        </div>
      ) : (
        <span style={{ ...style, color }}>{value}</span>
      )}
    </>
  );
}
