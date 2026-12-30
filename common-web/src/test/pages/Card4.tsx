import React from "react";
import { Progress } from "antd";

type ColorItem = {
  value: number;
  total: number;
  name: string;
};

const colorItems: ColorItem[] = [
  { value: 648, total: 751, name: "Orange" },
  { value: 215, total: 651, name: "Malachite" },
  { value: 84, total: 120, name: "Blue" },
  { value: 846, total: 804, name: "Purple" },
  { value: 458, total: 901, name: "Pink" },
  { value: 215, total: 651, name: "Green" },
];

const PopularColors: React.FC = () => {
  return (
    <div
      style={{
        position: "relative",
        width: "17.1875rem",
        height: "23.75rem",
        overflow: "hidden",
        borderRadius: "12px",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "1.875rem",
          top: "1.875rem",
          fontFamily: "Poppins, sans-serif",
          fontSize: "1rem",
          fontWeight: 700,
          lineHeight: "1.25rem",
          letterSpacing: "0.01px",
          color: "#414d55",
          textAlign: "left",
        }}
      >
        Popular colors
      </div>
      <div
        style={{
          position: "absolute",
          left: "1.875rem",
          top: "4.375rem",
          width: "13.4375rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.0625rem",
        }}
      >
        {colorItems.map((item) => {
          const percentage = Math.min((item.value / item.total) * 100, 100);
          return (
            <div
              key={item.name}
              style={{
                width: "100%",
                height: "2rem",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "1.25rem",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    fontFamily: "Roboto, sans-serif",
                    fontSize: "0.8125rem",
                    fontWeight: 700,
                    lineHeight: "1.25rem",
                    color: "#414d55",
                    textAlign: "left",
                  }}
                >
                  {item.value} of {item.total}
                </div>
                <div
                  style={{
                    position: "absolute",
                    right: 0,
                    top: "0.0625rem",
                    fontFamily: "Roboto, sans-serif",
                    fontSize: "0.75rem",
                    fontWeight: 500,
                    lineHeight: "1.25rem",
                    color: "#28b5e1",
                    textAlign: "right",
                  }}
                >
                  {item.name}
                </div>
              </div>
              <Progress
                percent={percentage}
                showInfo={false}
                strokeColor={{
                  "0%": "#28b5e1",
                  "100%": "#63d4f2",
                }}
                trailColor="#e8eef1"
                strokeWidth={6}
                style={{
                  width: "100%",
                  margin: 0,
                  lineHeight: 1,
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PopularColors;
