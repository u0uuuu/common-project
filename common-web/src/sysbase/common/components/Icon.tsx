import { Icon as Iconify } from "@iconify/react";

interface IconProps {
  icon?: string;
  size?: number;
  style?: React.CSSProperties;
  className?: string;
}

export function Icon(props: IconProps) {
  const { icon, size, style, className } = props;
  return (
    <>
      {icon ? (
        <Iconify
          className={className}
          style={{ ...style, width: size, height: size }}
          icon={icon}
          // width={size}
          // height={size}
        />
      ) : undefined}
    </>
  );
}
