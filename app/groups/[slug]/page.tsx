import Header from "@/components/layout/Header";
import PostCard from "@/components/PostCard";
import { MOCK_GROUPS, MOCK_POSTS, MOCK_USERS } from "@/lib/mock-data";
import { Users, Globe, Lock, Settings, Bell } from "lucide-react";

export default async function GroupDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const group = MOCK_GROUPS.find((g) => g.slug === slug) || MOCK_GROUPS[0];
  const groupPosts = MOCK_POSTS.slice(0, 4);
  const members = MOCK_USERS.slice(0, 5);

  const TABS = ["Feed", "About", "Members", "Media", "Events"];

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2" }}>
      <Header />

      {/* Cover */}
      <div style={{ position: "relative", height: "260px", overflow: "hidden" }}>
        <img
          src={group.cover_url}
          alt={group.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(44,26,14,0.8) 0%, transparent 60%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "24px",
            left: "24px",
            right: "24px",
            maxWidth: "1280px",
            margin: "0 auto",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <div style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
                <span
                  style={{
                    backgroundColor: group.privacy === "public" ? "#E8F4F0" : "#F0EBE3",
                    color: group.privacy === "public" ? "#3A6B35" : "#5C3D1E",
                    fontSize: "11px",
                    fontWeight: 600,
                    padding: "3px 10px",
                    borderRadius: "999px",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  {group.privacy === "public" ? <Globe size={11} /> : <Lock size={11} />}
                  {group.privacy.charAt(0).toUpperCase() + group.privacy.slice(1)} Group
                </span>
                <span
                  style={{
                    backgroundColor: "#FEF3E2",
                    color: "#C07B20",
                    fontSize: "11px",
                    fontWeight: 600,
                    padding: "3px 10px",
                    borderRadius: "999px",
                    textTransform: "capitalize",
                  }}
                >
                  {group.category}
                </span>
              </div>
              <h1
                style={{
                  fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                  fontSize: "clamp(22px, 3vw, 34px)",
                  fontWeight: 700,
                  color: "white",
                  marginBottom: "6px",
                }}
              >
                {group.name}
              </h1>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "rgba(250,247,242,0.85)", fontSize: "14px" }}>
                <Users size={15} />
                {group.member_count.toLocaleString()} members
                {group.post_count_week && (
                  <span style={{ opacity: 0.7 }}>· {group.post_count_week} posts/week</span>
                )}
              </div>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                style={{
                  backgroundColor: "rgba(255,255,255,0.15)",
                  color: "white",
                  border: "1px solid rgba(255,255,255,0.3)",
                  borderRadius: "8px",
                  padding: "10px 14px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "13px",
                  fontWeight: 500,
                }}
              >
                <Bell size={15} /> Notifications
              </button>
              {group.is_member ? (
                <button
                  style={{
                    backgroundColor: "#3A6B35",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    padding: "10px 20px",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: 600,
                  }}
                >
                  ✓ Joined
                </button>
              ) : (
                <button
                  style={{
                    backgroundColor: "#D48C2B",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    padding: "10px 24px",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: 600,
                  }}
                >
                  Join Group
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={{ backgroundColor: "white", borderBottom: "1px solid #F0EBE3", position: "sticky", top: "64px", zIndex: 40 }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", display: "flex", gap: "4px" }}>
          {TABS.map((tab, i) => (
            <button
              key={tab}
              style={{
                padding: "14px 18px",
                border: "none",
                background: "none",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: 500,
                color: i === 0 ? "#D48C2B" : "#8C7B6B",
                borderBottom: i === 0 ? "2px solid #D48C2B" : "2px solid transparent",
                transition: "all 150ms",
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "24px",
          display: "grid",
          gridTemplateColumns: "1fr 300px",
          gap: "24px",
          alignItems: "start",
        }}
      >
        {/* Feed */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Post Composer */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "16px",
              boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
              padding: "16px",
            }}
          >
            <div style={{ display: "flex", gap: "12px" }}>
              <img
                src={MOCK_USERS[0].avatar_url}
                alt=""
                style={{ width: "40px", height: "40px", borderRadius: "50%", flexShrink: 0 }}
              />
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#F0EBE3",
                  borderRadius: "999px",
                  padding: "10px 16px",
                  cursor: "text",
                  fontSize: "14px",
                  color: "#8C7B6B",
                }}
              >
                Post something in {group.name}...
              </div>
            </div>
          </div>

          {groupPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>

        {/* Sidebar */}
        <aside style={{ position: "sticky", top: "128px", display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* About */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "16px",
              boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
              padding: "16px",
            }}
          >
            <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#2C1A0E", marginBottom: "10px", fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)" }}>
              About
            </h3>
            <p style={{ fontSize: "13px", color: "#5C3D1E", lineHeight: "1.6", marginBottom: "16px" }}>
              {group.description}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "13px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#8C7B6B" }}>Members</span>
                <span style={{ fontWeight: 600, color: "#2C1A0E" }}>{group.member_count.toLocaleString()}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#8C7B6B" }}>Posts / week</span>
                <span style={{ fontWeight: 600, color: "#2C1A0E" }}>{group.post_count_week || "—"}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#8C7B6B" }}>Privacy</span>
                <span style={{ fontWeight: 600, color: "#2C1A0E", textTransform: "capitalize" }}>{group.privacy}</span>
              </div>
            </div>
          </div>

          {/* Moderators */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "16px",
              boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
              padding: "16px",
            }}
          >
            <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#2C1A0E", marginBottom: "12px", fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)" }}>
              Moderators
            </h3>
            {members.slice(0, 2).map((user) => (
              <div key={user.id} style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "10px" }}>
                <img src={user.avatar_url} alt={user.display_name} style={{ width: "32px", height: "32px", borderRadius: "50%" }} />
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#2C1A0E" }}>{user.display_name}</div>
                  <div style={{ fontSize: "11px", color: "#8C7B6B" }}>@{user.username}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Related Groups */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "16px",
              boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
              padding: "16px",
            }}
          >
            <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#2C1A0E", marginBottom: "12px", fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)" }}>
              Related Groups
            </h3>
            {MOCK_GROUPS.filter((g) => g.id !== group.id).slice(0, 3).map((g) => (
              <div key={g.id} style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "10px" }}>
                <img src={g.cover_url} alt={g.name} style={{ width: "40px", height: "40px", borderRadius: "8px", objectFit: "cover" }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "12px", fontWeight: 600, color: "#2C1A0E" }}>{g.name}</div>
                  <div style={{ fontSize: "11px", color: "#8C7B6B" }}>{g.member_count.toLocaleString()} members</div>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
