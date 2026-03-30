"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import { CURRENT_USER } from "@/lib/mock-data";
import { ArrowLeft, Bell, Lock, Shield, Trash2, CheckCircle } from "lucide-react";
import Link from "next/link";

const TABS = [
  { id: "account", label: "Account", icon: Lock },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "privacy", label: "Privacy", icon: Shield },
];

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      style={{
        width: "44px",
        height: "24px",
        borderRadius: "12px",
        backgroundColor: checked ? "#3A6B35" : "#D6CCBF",
        border: "none",
        cursor: "pointer",
        position: "relative",
        transition: "background 200ms",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          position: "absolute",
          top: "3px",
          left: checked ? "23px" : "3px",
          width: "18px",
          height: "18px",
          borderRadius: "50%",
          backgroundColor: "white",
          transition: "left 200ms",
        }}
      />
    </button>
  );
}

export default function SettingsPage() {
  const [tab, setTab] = useState("account");
  const [saved, setSaved] = useState(false);
  const [notifs, setNotifs] = useState({
    comments: true,
    reactions: true,
    follows: true,
    messages: true,
    group_posts: false,
    marketplace: true,
    email_digest: false,
  });
  const [privacy, setPrivacy] = useState({
    profile_public: true,
    show_location: true,
    allow_messages: true,
    show_email: false,
  });

  function save() {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    border: "1px solid #E8E0D6",
    borderRadius: "8px",
    fontSize: "14px",
    color: "#2C1A0E",
    backgroundColor: "#F0EBE3",
    outline: "none",
    boxSizing: "border-box" as const,
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2" }}>
      <Header />

      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "32px 24px" }}>
        <Link
          href={`/profile/${CURRENT_USER.username}`}
          style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#8C7B6B", textDecoration: "none", fontSize: "13px", marginBottom: "24px" }}
        >
          <ArrowLeft size={15} /> Back to profile
        </Link>

        <h1
          style={{
            fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
            fontSize: "28px",
            fontWeight: 700,
            color: "#2C1A0E",
            marginBottom: "32px",
          }}
        >
          Settings
        </h1>

        {saved && (
          <div style={{ display: "flex", alignItems: "center", gap: "10px", backgroundColor: "rgba(58,107,53,0.1)", border: "1px solid rgba(58,107,53,0.3)", borderRadius: "10px", padding: "12px 16px", marginBottom: "20px", color: "#3A6B35", fontSize: "14px", fontWeight: 500 }}>
            <CheckCircle size={18} /> Settings saved
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: "24px" }}>
          {/* Sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "10px 14px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: tab === id ? "#F0EBE3" : "transparent",
                  color: tab === id ? "#2C1A0E" : "#8C7B6B",
                  fontWeight: tab === id ? 600 : 400,
                  fontSize: "14px",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <Icon size={16} /> {label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "28px", boxShadow: "0 1px 4px rgba(44,26,14,0.08)" }}>
            {tab === "account" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <h2 style={{ fontSize: "16px", fontWeight: 600, color: "#2C1A0E", margin: 0 }}>Account settings</h2>

                <div>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 500, color: "#5C3D1E", marginBottom: "6px" }}>Email address</label>
                  <input type="email" defaultValue="marcus@jfarms.com" style={inputStyle} />
                </div>

                <hr style={{ border: "none", borderTop: "1px solid #F0EBE3" }} />
                <h3 style={{ fontSize: "14px", fontWeight: 600, color: "#2C1A0E", margin: 0 }}>Change password</h3>

                <div>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 500, color: "#5C3D1E", marginBottom: "6px" }}>Current password</label>
                  <input type="password" placeholder="••••••••" style={inputStyle} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 500, color: "#5C3D1E", marginBottom: "6px" }}>New password</label>
                  <input type="password" placeholder="••••••••" style={inputStyle} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 500, color: "#5C3D1E", marginBottom: "6px" }}>Confirm new password</label>
                  <input type="password" placeholder="••••••••" style={inputStyle} />
                </div>

                <button onClick={save} style={{ backgroundColor: "#D48C2B", color: "white", fontWeight: 700, fontSize: "14px", padding: "10px 24px", borderRadius: "8px", border: "none", cursor: "pointer", alignSelf: "flex-start" }}>
                  Save changes
                </button>

                <hr style={{ border: "none", borderTop: "1px solid #F0EBE3" }} />
                <div>
                  <h3 style={{ fontSize: "14px", fontWeight: 600, color: "#C0392B", marginBottom: "8px" }}>Danger zone</h3>
                  <p style={{ fontSize: "13px", color: "#8C7B6B", marginBottom: "12px" }}>Permanently delete your account and all your data. This cannot be undone.</p>
                  <button style={{ display: "flex", alignItems: "center", gap: "8px", backgroundColor: "transparent", border: "1px solid #C0392B", color: "#C0392B", fontWeight: 600, fontSize: "13px", padding: "8px 16px", borderRadius: "8px", cursor: "pointer" }}>
                    <Trash2 size={14} /> Delete account
                  </button>
                </div>
              </div>
            )}

            {tab === "notifications" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                <h2 style={{ fontSize: "16px", fontWeight: 600, color: "#2C1A0E", marginBottom: "20px" }}>Notification preferences</h2>
                {[
                  { key: "comments", label: "Comments on your posts", desc: "When someone comments on something you posted" },
                  { key: "reactions", label: "Reactions", desc: "When someone likes or reacts to your post" },
                  { key: "follows", label: "New followers", desc: "When someone starts following you" },
                  { key: "messages", label: "Direct messages", desc: "When you receive a new message" },
                  { key: "group_posts", label: "Group activity", desc: "New posts in groups you're a member of" },
                  { key: "marketplace", label: "Marketplace inquiries", desc: "When someone messages about your listing" },
                  { key: "email_digest", label: "Weekly email digest", desc: "A weekly summary of activity on AgRoots" },
                ].map(({ key, label, desc }) => (
                  <div key={key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid #F0EBE3" }}>
                    <div>
                      <p style={{ fontSize: "14px", fontWeight: 500, color: "#2C1A0E", margin: 0 }}>{label}</p>
                      <p style={{ fontSize: "12px", color: "#8C7B6B", margin: "2px 0 0" }}>{desc}</p>
                    </div>
                    <Toggle checked={notifs[key as keyof typeof notifs]} onChange={(v) => setNotifs({ ...notifs, [key]: v })} />
                  </div>
                ))}
                <button onClick={save} style={{ backgroundColor: "#D48C2B", color: "white", fontWeight: 700, fontSize: "14px", padding: "10px 24px", borderRadius: "8px", border: "none", cursor: "pointer", marginTop: "20px", alignSelf: "flex-start" }}>
                  Save preferences
                </button>
              </div>
            )}

            {tab === "privacy" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                <h2 style={{ fontSize: "16px", fontWeight: 600, color: "#2C1A0E", marginBottom: "20px" }}>Privacy settings</h2>
                {[
                  { key: "profile_public", label: "Public profile", desc: "Allow anyone (including non-members) to view your profile" },
                  { key: "show_location", label: "Show location", desc: "Display your state and county on your profile" },
                  { key: "allow_messages", label: "Allow messages", desc: "Let other members send you direct messages" },
                  { key: "show_email", label: "Show email address", desc: "Display your email publicly on your profile" },
                ].map(({ key, label, desc }) => (
                  <div key={key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid #F0EBE3" }}>
                    <div>
                      <p style={{ fontSize: "14px", fontWeight: 500, color: "#2C1A0E", margin: 0 }}>{label}</p>
                      <p style={{ fontSize: "12px", color: "#8C7B6B", margin: "2px 0 0" }}>{desc}</p>
                    </div>
                    <Toggle checked={privacy[key as keyof typeof privacy]} onChange={(v) => setPrivacy({ ...privacy, [key]: v })} />
                  </div>
                ))}
                <button onClick={save} style={{ backgroundColor: "#D48C2B", color: "white", fontWeight: 700, fontSize: "14px", padding: "10px 24px", borderRadius: "8px", border: "none", cursor: "pointer", marginTop: "20px", alignSelf: "flex-start" }}>
                  Save privacy settings
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
