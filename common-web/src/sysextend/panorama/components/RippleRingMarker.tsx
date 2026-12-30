import React from "react";
import { motion } from "motion/react";

export interface RippleRingMarkerProps {
  size?: number;
  color?: string;
  ringCount?: number;
  duration?: number;
  scale?: number;
  active?: boolean;
  onClick?: () => void;
}

export const RippleRingMarker: React.FC<RippleRingMarkerProps> = ({
  size = 14,
  color = "#722ED1",
  ringCount = 1,
  duration = 1,
  scale = 1,
  active = true,
  onClick,
}) => {
  return (
    <motion.div
      onClick={onClick}
      style={{
        position: "relative",
        width: size * 4,
        height: size * 4,
        transform: `scale(${scale})`,
        pointerEvents: "auto",
      }}
    >
      {/* 波纹环（严格同心） */}
      {active &&
        Array.from({ length: ringCount }).map((_, i) => (
          <motion.span
            key={i}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: size,
              height: size,
              borderRadius: "50%",
              border: `1px solid ${color}`,
              // background: "blue",
              transform: "translate(-50%, -50%)",
              pointerEvents: "none",
              // boxSizing: "border-box",
            }}
            animate={{
              scale: [1, 2],
              // width: [size * 1, size * 2],
              // height: [size * 1, size * 2],
              opacity: [1, 0],
              translateX: ["-50%", "-50%"],
              translateY: ["-50%", "-50%"],
            }}
            transition={{
              duration,
              ease: "easeOut",
              repeat: Infinity,
              delay: (duration / ringCount) * i,
            }}
          />
        ))}

      {/* 中心点（同一个锚点） */}
      <motion.span
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: size,
          height: size,
          borderRadius: "50%",
          background: color,
          transform: "translate(-50%, -50%)",
          // boxShadow: `0 8px 24px ${color}55`,
          pointerEvents: "none",
        }}
        animate={
          active
            ? {
                scale: [1, 1.08, 1],
                translateX: ["-50%", "-50%"],
                translateY: ["-50%", "-50%"],
              }
            : {
                scale: 1,
                translateX: ["-50%", "-50%"],
                translateY: ["-50%", "-50%"],
              }
        }
        transition={{
          duration: duration * 0.8,
          repeat: active ? Infinity : 0,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  );
};
