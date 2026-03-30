"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { MOCK_NOTIFICATIONS } from "@/lib/mock-data";
import { Bell, MessageCircle, Heart, UserPlus, CheckCheck } from "lucide-react";
import Link from "next/link";

const ICON_MAP: Record<string, React.ReactNode> = {
  comment: <MessageCircle size={18} color="#3A6B35" />,
  reaction: <Heart size={18} color="#D48C2B" />,
  follow: <UserPlus size={18} color="#5C3D1E" />,
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
  }

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2", display: "flex", flexDirection: "column" }}>
      <Header />

      <div
        style={{
          background: "linear-gradient(135deg, #2C1A0E 0%, #3A6B35 100%)",
          padding: "40px 24px",
        }}
      >
        <div style={{ maxWidth: "720px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <h1
              style={{
                fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                fontSize: "clamp(24px, 4vw, 36px)",
                fontWeight: 700,
                color: "white",
                marginBottom: "6px",
              }}
            >
              Notifications
            </h1>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "14px" }}>
              {unreadCount > 0 ? `${unreadCount} unread` : "You're all caught up"}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                backgroundColor: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.25)",
                color: "white",
                padding: "8px 16px",
                borderRadius: "8px",
                fontSize: "13px",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              <CheckCheck size={15} /> Mark all read
            </button>
          )}
        </div>
      </div>

      <div style={{ flex: 1, maxWidth: "720px", margin: "0 auto", width: "100%", padding: "32px 24px" }}>
        {notifications.length === 0 ? (
          <div style={{ textAlign: "center", padding: "64px 0" }}>
            <Bell size={48} color="#C8B9A8" style={{ margin: "0 auto 16px" }} />
            <p style={{ color: "#8C7B6B", fontSize: "16px" }}>No notifications yet</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            {notifications.map((n) => (
              <div
                key={n.id}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "14px",
                  padding: "16px",
                  borderRadius: "12px",
                  backgroundColor: n.is_read ? "white" : "rgba(212,140,43,0.06)",
                  borderLeft: n.is_read ? "none" : "3px solid #D48C2B",
                  transition: "background 150ms",
                }}
              >
                {/* Actor avatar */}
                <div style={{ position: "relative", flexShrink: 0 }}>
                  <img
                    src={n.actor.avatar_url}
                    alt={n.actor.display_name}
                    style={{ width: "44px", height: "44px", borderRadius: "50%", backgroundColor: "#F0EBE3" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: -2,
                      right: -2,
                      backgroundColor: "white",
                      borderRadius: "50%",
                      padding: "2px",
                      lineHeight: 0,
                    }}
                  >
                    {ICON_MAP[n.type] ?? <Bell size={14} color="#8C7B6B" />}
                  </div>
                </div>

                {/* Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: "14px", color: "#2C1A0E", lineHeight: "1.5", margin: 0 }}>
                    <strong>{n.actor.display_name}</strong> {n.content}
                  </p>
                  <p style={{ fontSize: "12px", color: "#8C7B6B", marginTop: "4px" }}>{n.created_at}</p>
                </div>

                {!n.is_read && (
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      backgroundColor: "#D48C2B",
                      flexShrink: 0,
                      marginTop: "6px",
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <Link
            href="/feed"
            style={{
              fontSize: "14px",
              color: "#3A6B35",
              textDecoration: "underline",
            }}
          >
            Back to feed
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
