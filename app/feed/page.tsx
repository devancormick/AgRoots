"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import PostCard from "@/components/PostCard";
import {
  MOCK_POSTS,
  MOCK_GROUPS,
  MOCK_USERS,
  CURRENT_USER,
  MOCK_TRENDING_TOPICS,
  MOCK_EVENTS,
  MOCK_LISTINGS,
} from "@/lib/mock-data";
import {
  Image,
  Link2,
  BarChart2,
  MapPin,
  Users,
  TrendingUp,
  Calendar,
  ShoppingBag,
  UserPlus,
  Bookmark,
} from "lucide-react";
import Link from "next/link";

const FILTER_TABS = ["All", "Following", "Groups", "Trending"];

export default function FeedPage() {
  const [activeTab, setActiveTab] = useState("All");
  const [postText, setPostText] = useState("");

  const myGroups = MOCK_GROUPS.filter((g) => g.is_member);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2" }}>
      <Header />

      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "24px 16px",
          display: "grid",
          gridTemplateColumns: "260px 1fr 300px",
          gap: "24px",
          alignItems: "start",
        }}
      >
        {/* Left Sidebar */}
        <aside style={{ position: "sticky", top: "88px" }}>
          {/* Profile Mini Card */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "16px",
              boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
              overflow: "hidden",
              marginBottom: "16px",
            }}
          >
            <div
              style={{
                height: "60px",
                background: "linear-gradient(135deg, #3A6B35, #2C1A0E)",
              }}
            />
            <div style={{ padding: "0 16px 16px" }}>
              <div style={{ marginTop: "-28px", marginBottom: "12px" }}>
                <img
                  src={CURRENT_USER.avatar_url}
                  alt={CURRENT_USER.display_name}
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    border: "3px solid white",
                    backgroundColor: "#F0EBE3",
                  }}
                />
              </div>
              <div style={{ fontWeight: 700, fontSize: "15px", color: "#2C1A0E" }}>
                {CURRENT_USER.display_name}
              </div>
              <div style={{ fontSize: "12px", color: "#8C7B6B", marginBottom: "4px" }}>
                @{CURRENT_USER.username}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "#5C3D1E" }}>
                <MapPin size={12} />
                {CURRENT_USER.location_county}, {CURRENT_USER.location_state}
              </div>
              <div style={{ display: "flex", gap: "16px", marginTop: "12px", paddingTop: "12px", borderTop: "1px solid #F0EBE3" }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontWeight: 700, fontSize: "15px", color: "#2C1A0E" }}>{CURRENT_USER.followers.toLocaleString()}</div>
                  <div style={{ fontSize: "11px", color: "#8C7B6B" }}>Followers</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontWeight: 700, fontSize: "15px", color: "#2C1A0E" }}>{CURRENT_USER.following}</div>
                  <div style={{ fontSize: "11px", color: "#8C7B6B" }}>Following</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "16px",
              boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
              padding: "16px",
              marginBottom: "16px",
            }}
          >
            {[
              { label: "My Groups", icon: <Users size={15} />, href: "/groups" },
              { label: "Saved Posts", icon: <Bookmark size={15} />, href: "/profile/saved" },
              { label: "My Listings", icon: <ShoppingBag size={15} />, href: "/marketplace" },
            ].map(({ label, icon, href }) => (
              <Link
                key={label}
                href={href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "9px 4px",
                  color: "#5C3D1E",
                  fontSize: "14px",
                  fontWeight: 500,
                  textDecoration: "none",
                  borderBottom: "1px solid #F0EBE3",
                }}
              >
                <span style={{ color: "#8C7B6B" }}>{icon}</span>
                {label}
              </Link>
            ))}
          </div>

          {/* Suggested Groups */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "16px",
              boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
              padding: "16px",
            }}
          >
            <h4 style={{ fontSize: "13px", fontWeight: 600, color: "#8C7B6B", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "12px" }}>
              Suggested Groups
            </h4>
            {MOCK_GROUPS.filter((g) => !g.is_member).slice(0, 3).map((group) => (
              <Link
                key={group.id}
                href={`/groups/${group.slug}`}
                style={{ textDecoration: "none", display: "flex", gap: "10px", alignItems: "center", marginBottom: "12px" }}
              >
                <img
                  src={group.cover_url}
                  alt={group.name}
                  style={{ width: "40px", height: "40px", borderRadius: "8px", objectFit: "cover", flexShrink: 0 }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#2C1A0E", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {group.name}
                  </div>
                  <div style={{ fontSize: "11px", color: "#8C7B6B" }}>{group.member_count.toLocaleString()} members</div>
                </div>
                <button
                  style={{
                    backgroundColor: "#D48C2B",
                    color: "white",
                    border: "none",
                    borderRadius: "999px",
                    padding: "4px 10px",
                    fontSize: "11px",
                    fontWeight: 600,
                    cursor: "pointer",
                    flexShrink: 0,
                  }}
                >
                  Join
                </button>
              </Link>
            ))}
          </div>
        </aside>

        {/* Center Feed */}
        <main>
          {/* Post Composer */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "16px",
              boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
              padding: "16px",
              marginBottom: "20px",
            }}
          >
            <div style={{ display: "flex", gap: "12px", marginBottom: "12px" }}>
              <img
                src={CURRENT_USER.avatar_url}
                alt={CURRENT_USER.display_name}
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
                onClick={() => {}}
              >
                What&apos;s on your mind, {CURRENT_USER.display_name.split(" ")[0]}?
              </div>
            </div>
            <div style={{ display: "flex", gap: "4px", paddingTop: "8px", borderTop: "1px solid #F0EBE3" }}>
              {[
                { icon: <Image size={16} />, label: "Photo" },
                { icon: <Link2 size={16} />, label: "Link" },
                { icon: <BarChart2 size={16} />, label: "Poll" },
              ].map(({ icon, label }) => (
                <button
                  key={label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: "none",
                    background: "none",
                    cursor: "pointer",
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#8C7B6B",
                  }}
                >
                  {icon}
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Filter Tabs */}
          <div
            style={{
              display: "flex",
              gap: "4px",
              marginBottom: "20px",
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "6px",
              boxShadow: "0 1px 4px rgba(44,26,14,0.08)",
            }}
          >
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: "8px 18px",
                  borderRadius: "8px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: 500,
                  backgroundColor: activeTab === tab ? "#D48C2B" : "transparent",
                  color: activeTab === tab ? "white" : "#8C7B6B",
                  transition: "all 150ms",
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Posts */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {MOCK_POSTS.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </main>

        {/* Right Sidebar */}
        <aside style={{ position: "sticky", top: "88px", display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Trending Topics */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "16px",
              boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
              padding: "16px",
            }}
          >
            <h4 style={{ fontSize: "13px", fontWeight: 600, color: "#8C7B6B", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
              <TrendingUp size={13} /> Trending Topics
            </h4>
            {MOCK_TRENDING_TOPICS.map((topic) => (
              <Link
                key={topic.tag}
                href={`/explore?tag=${topic.tag}`}
                style={{ textDecoration: "none", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: "1px solid #F0EBE3" }}
              >
                <span style={{ fontSize: "13px", fontWeight: 500, color: "#3A6B35" }}>#{topic.tag}</span>
                <span style={{ fontSize: "11px", color: "#8C7B6B" }}>{topic.count.toLocaleString()} posts</span>
              </Link>
            ))}
          </div>

          {/* Upcoming Events */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "16px",
              boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
              padding: "16px",
            }}
          >
            <h4 style={{ fontSize: "13px", fontWeight: 600, color: "#8C7B6B", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Calendar size={13} /> Upcoming Events
            </h4>
            {MOCK_EVENTS.slice(0, 2).map((event) => (
              <Link
                key={event.id}
                href={`/events/${event.id}`}
                style={{ textDecoration: "none", display: "block", marginBottom: "12px" }}
              >
                <div style={{ display: "flex", gap: "10px" }}>
                  <img
                    src={event.cover_url}
                    alt={event.title}
                    style={{ width: "48px", height: "48px", borderRadius: "8px", objectFit: "cover", flexShrink: 0 }}
                  />
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: 600, color: "#2C1A0E", lineHeight: "1.3", marginBottom: "3px" }}>{event.title}</div>
                    <div style={{ fontSize: "11px", color: "#8C7B6B" }}>{event.starts_at}</div>
                  </div>
                </div>
              </Link>
            ))}
            <Link href="/events" style={{ fontSize: "13px", color: "#D48C2B", fontWeight: 500, textDecoration: "none" }}>
              View all events →
            </Link>
          </div>

          {/* Who to Follow */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "16px",
              boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
              padding: "16px",
            }}
          >
            <h4 style={{ fontSize: "13px", fontWeight: 600, color: "#8C7B6B", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
              <UserPlus size={13} /> Who to Follow
            </h4>
            {MOCK_USERS.filter((u) => u.id !== CURRENT_USER.id).slice(0, 3).map((user) => (
              <div key={user.id} style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "12px" }}>
                <img
                  src={user.avatar_url}
                  alt={user.display_name}
                  style={{ width: "36px", height: "36px", borderRadius: "50%", flexShrink: 0 }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#2C1A0E", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {user.display_name}
                  </div>
                  <div style={{ fontSize: "11px", color: "#8C7B6B", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {user.location_state}
                  </div>
                </div>
                <button
                  style={{
                    backgroundColor: "transparent",
                    color: "#D48C2B",
                    border: "1.5px solid #D48C2B",
                    borderRadius: "999px",
                    padding: "4px 12px",
                    fontSize: "11px",
                    fontWeight: 600,
                    cursor: "pointer",
                    flexShrink: 0,
                  }}
                >
                  Follow
                </button>
              </div>
            ))}
          </div>

          {/* Marketplace Spotlight */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "16px",
              boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
              overflow: "hidden",
            }}
          >
            <div style={{ padding: "12px 16px 8px", borderBottom: "1px solid #F0EBE3" }}>
              <h4 style={{ fontSize: "13px", fontWeight: 600, color: "#8C7B6B", textTransform: "uppercase", letterSpacing: "0.05em", display: "flex", alignItems: "center", gap: "6px" }}>
                <ShoppingBag size={13} /> Marketplace Spotlight
              </h4>
            </div>
            <Link href={`/marketplace/${MOCK_LISTINGS[0].id}`} style={{ textDecoration: "none" }}>
              <img
                src={MOCK_LISTINGS[0].images[0]}
                alt={MOCK_LISTINGS[0].title}
                style={{ width: "100%", height: "130px", objectFit: "cover" }}
              />
              <div style={{ padding: "12px" }}>
                <div style={{ fontSize: "13px", fontWeight: 600, color: "#2C1A0E", marginBottom: "4px" }}>{MOCK_LISTINGS[0].title}</div>
                <div style={{ fontSize: "16px", fontWeight: 700, color: "#D48C2B" }}>
                  ${MOCK_LISTINGS[0].price?.toLocaleString()}
                </div>
              </div>
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
