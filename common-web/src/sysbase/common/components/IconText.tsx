import { useMemo, useState } from "react";

interface IconTextProps {
  icon: React.ReactNode | string;
  text: string;
  iconSize?: number;
  textSize?: number;
}

export function IconText(props: IconTextProps) {
  const { icon, text, iconSize = 30, textSize = 12 } = props;

  const [isHover, setIsHover] = useState(false);

  const iconNode = useMemo(() => {
    if (typeof icon === "string") {
      return (
        <div
          style={{
            backgroundImage: `url(${icon as string})`,
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            width: iconSize,
            height: iconSize,
            color: "white",
          }}
        />
      );
    } else {
      return icon;
    }
  }, [icon, iconSize]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        userSelect: "none",
        backgroundColor: isHover ? "rgba(255, 255, 255, 0.15)" : "transparent",
        border: isHover
          ? "1px solid rgba(255, 255, 255, 0.0)"
          : "1px solid rgba(255, 255, 255, 0)",
        width: "60px",
        padding: "8px 0px",
        borderRadius: 4,
        // cursor: "pointer",
        // transition: "all 0.3s ease",
      }}
      onMouseEnter={() => setIsHover(true)} // 鼠标移入时设置为 true
      onMouseLeave={() => setIsHover(false)} // 鼠标移出时设置为 false
    >
      {iconNode}
      <div
        style={{
          fontSize: textSize,
          fontWeight: 400,
          color: "white",
          textShadow: "0 1px 2px rgba(0,0,0,0.25)",
          width: "80px",
          textAlign: "center",
        }}
      >
        {text}
      </div>
    </div>
  );
}
