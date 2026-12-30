const AVATAR_URL = "https://randomuser.me/api/portraits/women/44.jpg";

interface ProfileCardProps {
  name?: string;
  role?: string;
  avatar?: string;
}

export function Card1({
  name = "Julia Robert",
  role = "frontend development",
  avatar = AVATAR_URL,
}: ProfileCardProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 28,
        width: "fit-content",
        maxWidth: "100%",
        padding: 16,
        background: "#ffffff",
        borderRadius: 16,
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
      }}
    >
      <img
        src={avatar}
        alt={name}
        style={{
          width: 96,
          height: 96,
          objectFit: "cover",
          borderRadius: 12,
          display: "block",
          flexShrink: 0,
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <div
          style={{
            fontSize: 26,
            fontWeight: 700,
            lineHeight: 1.2,
            color: "#1f2329",
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontSize: 18,
            lineHeight: 1.2,
            color: "#8a9099",
          }}
        >
          {role}
        </div>
      </div>
    </div>
  );
}
