import Header from "@/components/layout/Header";
import PostCard from "@/components/PostCard";
import { MOCK_USERS, MOCK_POSTS, MOCK_GROUPS, MOCK_LISTINGS } from "@/lib/mock-data";
import { MapPin, Calendar, Shield, UserPlus, MessageCircle } from "lucide-react";

const PROFILE_TABS = ["Posts", "Groups", "Listings", "About"];

export default async function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const user = MOCK_USERS.find((u) => u.username === username) || MOCK_USERS[0];
  const userPosts = MOCK_POSTS.filter((p) => p.author.username === username).slice(0, 3);
  const displayPosts = userPosts.length ? userPosts : MOCK_POSTS.slice(0, 3);

  const farmTypeLabels: Record<string, string> = {
    row_crop: "Row Crops",
    livestock: "Livestock",
    organic: "Organic",
    vegetable: "Vegetables",
    dairy: "Dairy",
    grain: "Grain",
    regenerative: "Regenerative",
    hobby: "Hobby Farm",
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2" }}>
      <Header />

      {/* Banner */}
      <div
        style={{
          height: "220px",
          background: "linear-gradient(135deg, #2C1A0E 0%, #3A6B35 60%, #D48C2B 100%)",
          position: "relative",
        }}
      />

      {/* Profile Header */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginTop: "-64px",
            marginBottom: "24px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-end" }}>
            <img
              src={user.avatar_url}
              alt={user.display_name}
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                border: "4px solid white",
                backgroundColor: "#F0EBE3",
                boxShadow: "0 4px 16px rgba(44,26,14,0.2)",
              }}
            />
            <div style={{ paddingBottom: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                <h1
                  style={{
                    fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                    fontSize: "26px",
                    fontWeight: 700,
                    color: "#2C1A0E",
                  }}
                >
                  {user.display_name}
                </h1>
                {user.is_verified && (
                  <span
                    style={{
                      backgroundColor: "#3A6B35",
                      color: "white",
                      fontSize: "12px",
                      fontWeight: 600,
                      padding: "2px 8px",
                      borderRadius: "4px",
                      display: "flex",
                      alignItems: "center",
                      gap: "3px",
                    }}
                  >
                    <Shield size={11} /> Verified
                  </span>
                )}
                {user.role === "moderator" && (
                  <span
                    style={{
                      backgroundColor: "#FEF3E2",
                      color: "#C07B20",
                      fontSize: "11px",
                      fontWeight: 600,
                      padding: "2px 8px",
                      borderRadius: "4px",
                    }}
                  >
                    Moderator
                  </span>
                )}
              </div>
              <div style={{ fontSize: "14px", color: "#8C7B6B", marginBottom: "6px" }}>@{user.username}</div>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "13px", color: "#5C3D1E" }}>
                  <MapPin size={13} />{user.location_county}, {user.location_state}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "13px", color: "#5C3D1E" }}>
                  <Calendar size={13} />Member since {user.member_since}
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px", paddingBottom: "8px" }}>
            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                backgroundColor: "white",
                color: "#5C3D1E",
                border: "1.5px solid rgba(92,61,30,0.3)",
                borderRadius: "999px",
                padding: "10px 20px",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <MessageCircle size={15} /> Message
            </button>
            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                backgroundColor: "#D48C2B",
                color: "white",
                border: "none",
                borderRadius: "999px",
                padding: "10px 24px",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(212,140,43,0.3)",
              }}
            >
              <UserPlus size={15} /> Follow
            </button>
          </div>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "flex",
            gap: "32px",
            marginBottom: "24px",
            flexWrap: "wrap",
          }}
        >
          {[
            { label: "Followers", value: user.followers.toLocaleString() },
            { label: "Following", value: user.following },
            { label: "Posts", value: MOCK_POSTS.length },
          ].map(({ label, value }) => (
            <div key={label}>
              <span style={{ fontSize: "20px", fontWeight: 700, color: "#2C1A0E" }}>{value}</span>
              {" "}
              <span style={{ fontSize: "14px", color: "#8C7B6B" }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Bio */}
        {user.bio && (
          <p
            style={{
              fontSize: "15px",
              color: "#5C3D1E",
              lineHeight: "1.65",
              marginBottom: "24px",
              maxWidth: "700px",
            }}
          >
            {user.bio}
          </p>
        )}

        {/* Farm Types */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "32px" }}>
          {user.farm_type.map((type) => (
            <span
              key={type}
              style={{
                backgroundColor: "#E8F4F0",
                color: "#3A6B35",
                fontSize: "12px",
                fontWeight: 600,
                padding: "4px 12px",
                borderRadius: "999px",
              }}
            >
              {farmTypeLabels[type] || type}
            </span>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "4px", borderBottom: "1px solid #F0EBE3", marginBottom: "24px" }}>
          {PROFILE_TABS.map((tab, i) => (
            <button
              key={tab}
              style={{
                padding: "12px 20px",
                border: "none",
                background: "none",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: 500,
                color: i === 0 ? "#D48C2B" : "#8C7B6B",
                borderBottom: i === 0 ? "2px solid #D48C2B" : "2px solid transparent",
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 300px",
            gap: "24px",
            alignItems: "start",
            paddingBottom: "48px",
          }}
        >
          {/* Posts */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {displayPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>

          {/* Sidebar */}
          <aside style={{ position: "sticky", top: "88px", display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* Groups */}
            <div
              style={{
                backgroundColor: "white",
                borderRadius: "16px",
                boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
                padding: "16px",
              }}
            >
              <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#2C1A0E", marginBottom: "12px", fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)" }}>
                Groups ({MOCK_GROUPS.filter((g) => g.is_member).length})
              </h3>
              {MOCK_GROUPS.filter((g) => g.is_member).slice(0, 3).map((group) => (
                <div key={group.id} style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "10px" }}>
                  <img src={group.cover_url} alt={group.name} style={{ width: "36px", height: "36px", borderRadius: "8px", objectFit: "cover" }} />
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: 600, color: "#2C1A0E" }}>{group.name}</div>
                    <div style={{ fontSize: "11px", color: "#8C7B6B" }}>{group.member_count.toLocaleString()} members</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Listings */}
            <div
              style={{
                backgroundColor: "white",
                borderRadius: "16px",
                boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
                padding: "16px",
              }}
            >
              <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#2C1A0E", marginBottom: "12px", fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)" }}>
                Active Listings
              </h3>
              {MOCK_LISTINGS.slice(0, 2).map((listing) => (
                <div key={listing.id} style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "10px" }}>
                  <img src={listing.images[0]} alt={listing.title} style={{ width: "48px", height: "48px", borderRadius: "8px", objectFit: "cover" }} />
                  <div>
                    <div style={{ fontSize: "12px", fontWeight: 600, color: "#2C1A0E", lineHeight: "1.3" }}>{listing.title}</div>
                    <div style={{ fontSize: "13px", fontWeight: 700, color: "#D48C2B" }}>
                      {listing.price ? `$${listing.price.toLocaleString()}` : "Contact"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
