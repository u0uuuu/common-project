interface Card2Props {
  headline?: string;
  content?: string;
}

export function Card2({
  headline = "Headline",
  content = "Please add your content here. Keep it short and simple. And smile :)",
}: Card2Props) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 16,
        width: 280,
        maxWidth: "100%",
        padding: 24,
        background: "#ffffff",
        borderRadius: 16,
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: "50%",
          background: "#d9d9d9",
          flexShrink: 0,
        }}
      />
      <div
        style={{
          fontSize: 22,
          fontWeight: 700,
          lineHeight: 1.2,
          color: "#1f2329",
        }}
      >
        {headline}
      </div>
      <div
        style={{
          fontSize: 16,
          lineHeight: 1.5,
          color: "#8a9099",
        }}
      >
        {content}
      </div>
    </div>
  );
}
