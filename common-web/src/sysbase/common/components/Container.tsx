import { theme } from "antd";
import { motion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

type ContainerProps = {
  style?: React.CSSProperties;
  children?: ReactNode;
  title?: string;
  showDivider?: boolean;
  titlePlacement?: "left" | "center" | "right";
  titleAreaStyle?: React.CSSProperties;
  contentAreaStyle?: React.CSSProperties;
} & HTMLMotionProps<"div">;

export function Container(props: ContainerProps) {
  const {
    style,
    children,
    title,
    showDivider = false,
    titlePlacement = "left",
    titleAreaStyle,
    contentAreaStyle,
  } = props;

  const { token } = theme.useToken();

  return (
    <>
      <motion.div
        style={{
          backgroundColor: token.colorBgContainer,
          // boxShadow: token.boxShadowTertiary,
          color: token.colorText,
          borderRadius: token.borderRadius,
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          overflow: "hidden",
          ...style,
        }}
        // initial={{ x: "100px", opacity: 0 }} // 初始状态：透明且在屏幕右边外面
        // animate={{ x: 0, opacity: 1 }} // 动画结束时：回到原位且完全不透明
        // transition={{
        //   duration: 5,
        //   ease: "easeOut", // 变化函数：easeOut，动画开始快，结束慢
        // }} // 动画持续时间为1秒
      >
        {/* 标题区域 */}
        {title && (
          <div
            style={{
              flex: "0 0 auto",
              padding: "10px",
              fontSize: 16,
              fontWeight: 500,
              display: "flex",
              alignItems: "center",
              justifyContent:
                titlePlacement === "left"
                  ? "flex-start"
                  : titlePlacement === "center"
                    ? "center"
                    : "flex-end",
              ...titleAreaStyle,
            }}
          >
            {title}
          </div>
        )}

        {/* 标题分隔符 */}
        {title && showDivider && (
          <div
            style={{
              flex: "0 0 auto",
              height: 1,
              backgroundColor: token.colorBorder,
            }}
          ></div>
        )}
        {/* 内容区域 */}
        <div
          style={{ flex: "1 1 auto", overflow: "hidden", ...contentAreaStyle }}
        >
          {children}
        </div>
      </motion.div>
    </>
  );
}
