import type { ReactNode } from "react";
import { AiModelVO } from "@/sysextend/ai/modules/model/types/AiModelVO";

interface Card3Props {
  data: AiModelVO;
}

// 状态标签
function StatusTag({ status }: { status: number }) {
  const enabled = status === 1;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "2px 10px",
        fontSize: 12,
        fontWeight: 600,
        lineHeight: "20px",
        borderRadius: 999,
        color: enabled ? "#18794e" : "#8a9099",
        background: enabled ? "#e3f6ea" : "#f0f1f3",
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: enabled ? "#22a55b" : "#b2b8c0",
        }}
      />
      {enabled ? "启用" : "停用"}
    </span>
  );
}

// 键值信息项
function InfoItem({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <span style={{ fontSize: 12, color: "#8a9099" }}>{label}</span>
      <span style={{ fontSize: 14, color: "#1f2329", wordBreak: "break-all" }}>
        {value || "-"}
      </span>
    </div>
  );
}

export function Card3({ data }: Card3Props) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 16,
        width: 360,
        maxWidth: "100%",
        padding: 20,
        background: "#ffffff",
        borderRadius: 16,
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
      }}
    >
      {/* 头部：名称 + 编码 + 状态 */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 4,
            minWidth: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 20,
              fontWeight: 700,
              color: "#1f2329",
            }}
          >
            <span
              style={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {data.name || "未命名模型"}
            </span>
            {data.defaultFlag === 1 && (
              <span
                style={{
                  flexShrink: 0,
                  padding: "1px 8px",
                  fontSize: 12,
                  fontWeight: 600,
                  lineHeight: "18px",
                  borderRadius: 6,
                  color: "#b26a00",
                  background: "#fff4d6",
                }}
              >
                默认
              </span>
            )}
          </div>
          <span
            style={{
              fontSize: 13,
              color: "#8a9099",
              fontFamily:
                "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
            }}
          >
            {data.code || "-"}
          </span>
        </div>
        <StatusTag status={data.status} />
      </div>

      <div style={{ height: 1, background: "#eef0f2" }} />

      {/* 信息网格 */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
        }}
      >
        <InfoItem label="厂商" value={data.providerName} />
        <InfoItem
          label="最大 Token"
          value={data.maxToken ? data.maxToken.toLocaleString() : data.maxToken}
        />
        <InfoItem label="排序" value={data.sort} />
        <InfoItem label="创建时间" value={data.createTime} />
      </div>

      {/* 备注 */}
      {data.remark && (
        <div
          style={{
            padding: 12,
            fontSize: 13,
            lineHeight: 1.5,
            color: "#5c636c",
            background: "#f7f8fa",
            borderRadius: 10,
          }}
        >
          {data.remark}
        </div>
      )}
    </div>
  );
}
