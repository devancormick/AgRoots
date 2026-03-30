import Link from "next/link";
import { Users, Lock, Globe } from "lucide-react";

interface Group {
  id: string;
  slug: string;
  name: string;
  description: string;
  cover_url: string;
  category: string;
  privacy: string;
  member_count: number;
  post_count_week?: number;
  is_member?: boolean;
}

const CATEGORY_COLORS: Record<string, { bg: string; color: string }> = {
  crops: { bg: "#E8F4F0", color: "#3A6B35" },
  livestock: { bg: "#FEF3E2", color: "#C07B20" },
  organic: { bg: "#E8F4F0", color: "#3A6B35" },
  technology: { bg: "#EEF2FF", color: "#4B4ACF" },
  dairy: { bg: "#EEF2FF", color: "#4B4ACF" },
  regenerative: { bg: "#E8F4F0", color: "#3A6B35" },
  equipment: { bg: "#F0EBE3", color: "#5C3D1E" },
  community: { bg: "#FEF3E2", color: "#C07B20" },
};

export default function GroupCard({ group }: { group: Group }) {
  const catColor =
    CATEGORY_COLORS[group.category] || { bg: "#F0EBE3", color: "#5C3D1E" };

  return (
    <Link
      href={`/groups/${group.slug}`}
      style={{ textDecoration: "none", display: "block" }}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "16px",
          boxShadow:
            "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
          overflow: "hidden",
          transition: "all 200ms ease",
          cursor: "pointer",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            "0 4px 20px rgba(44,26,14,0.12)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)";
        }}
      >
        {/* Cover */}
        <div
          style={{
            height: "120px",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <img
            src={group.cover_url}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(44,26,14,0.6) 0%, transparent 60%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "8px",
              left: "12px",
              right: "12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                backgroundColor: catColor.bg,
                color: catColor.color,
                fontSize: "11px",
                fontWeight: 600,
                padding: "2px 8px",
                borderRadius: "999px",
                textTransform: "capitalize",
              }}
            >
              {group.category}
            </span>
            <span
              style={{
                color: "rgba(250,247,242,0.9)",
                fontSize: "11px",
                display: "flex",
                alignItems: "center",
                gap: "3px",
              }}
            >
              {group.privacy === "public" ? (
                <Globe size={11} />
              ) : (
                <Lock size={11} />
              )}
              {group.privacy}
            </span>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "14px" }}>
          <h3
            style={{
              fontFamily:
                "var(--font-display, 'Playfair Display', Georgia, serif)",
              fontSize: "15px",
              fontWeight: 700,
              color: "#2C1A0E",
              marginBottom: "6px",
              lineHeight: "1.3",
            }}
          >
            {group.name}
          </h3>
          <p
            style={{
              fontSize: "12px",
              color: "#8C7B6B",
              lineHeight: "1.5",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {group.description}
          </p>
          <div
            style={{
              marginTop: "12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                fontSize: "12px",
                color: "#5C3D1E",
                fontWeight: 500,
              }}
            >
              <Users size={13} />
              {group.member_count.toLocaleString()} members
            </span>
            {group.is_member ? (
              <span
                style={{
                  backgroundColor: "#E8F4F0",
                  color: "#3A6B35",
                  fontSize: "11px",
                  fontWeight: 600,
                  padding: "4px 10px",
                  borderRadius: "999px",
                }}
              >
                ✓ Joined
              </span>
            ) : (
              <span
                style={{
                  backgroundColor: "#D48C2B",
                  color: "white",
                  fontSize: "11px",
                  fontWeight: 600,
                  padding: "4px 10px",
                  borderRadius: "999px",
                }}
              >
                Join
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
