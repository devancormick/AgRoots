"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Bell,
  MessageCircle,
  Search,
  Menu,
  X,
  Sprout,
  ChevronDown,
  Home,
  Users,
  ShoppingBag,
  CalendarDays,
  BookOpen,
  User,
} from "lucide-react";
import { CURRENT_USER, MOCK_NOTIFICATIONS } from "@/lib/mock-data";

const NAV_LINKS = [
  { href: "/feed", label: "Feed", icon: Home },
  { href: "/groups", label: "Groups", icon: Users },
  { href: "/marketplace", label: "Marketplace", icon: ShoppingBag },
  { href: "/events", label: "Events", icon: CalendarDays },
  { href: "/learn", label: "Learn", icon: BookOpen },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const unreadCount = MOCK_NOTIFICATIONS.filter((n) => !n.is_read).length;

  return (
    <header
      style={{
        backgroundColor: "#2C1A0E",
        borderBottom: "1px solid rgba(212,140,43,0.2)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              backgroundColor: "#D48C2B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Sprout size={20} color="white" />
          </div>
          <span
            style={{
              fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
              fontWeight: 700,
              fontSize: "22px",
              color: "#FAF7F2",
              letterSpacing: "-0.3px",
            }}
          >
            AgRoots
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            flex: 1,
            justifyContent: "center",
          }}
          className="hidden md:flex"
        >
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              style={{
                color: "rgba(250,247,242,0.75)",
                padding: "6px 14px",
                borderRadius: "8px",
                fontSize: "14px",
                fontWeight: 500,
                textDecoration: "none",
                transition: "all 150ms",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLAnchorElement).style.color = "#FAF7F2";
                (e.target as HTMLAnchorElement).style.backgroundColor =
                  "rgba(212,140,43,0.15)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLAnchorElement).style.color =
                  "rgba(250,247,242,0.75)";
                (e.target as HTMLAnchorElement).style.backgroundColor =
                  "transparent";
              }}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {/* Search */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            style={{
              background: "rgba(250,247,242,0.1)",
              border: "none",
              borderRadius: "8px",
              padding: "8px",
              cursor: "pointer",
              color: "rgba(250,247,242,0.8)",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Search size={18} />
          </button>

          {/* Notifications */}
          <Link
            href="/notifications"
            style={{
              position: "relative",
              background: "rgba(250,247,242,0.1)",
              border: "none",
              borderRadius: "8px",
              padding: "8px",
              cursor: "pointer",
              color: "rgba(250,247,242,0.8)",
              display: "flex",
              alignItems: "center",
              textDecoration: "none",
            }}
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "4px",
                  right: "4px",
                  width: "16px",
                  height: "16px",
                  borderRadius: "50%",
                  backgroundColor: "#D48C2B",
                  color: "white",
                  fontSize: "10px",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {unreadCount}
              </span>
            )}
          </Link>

          {/* Messages */}
          <Link
            href="/messages"
            style={{
              background: "rgba(250,247,242,0.1)",
              border: "none",
              borderRadius: "8px",
              padding: "8px",
              cursor: "pointer",
              color: "rgba(250,247,242,0.8)",
              display: "flex",
              alignItems: "center",
              textDecoration: "none",
            }}
          >
            <MessageCircle size={18} />
          </Link>

          {/* Profile Dropdown */}
          <div style={{ position: "relative" }}>
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(250,247,242,0.1)",
                border: "none",
                borderRadius: "8px",
                padding: "6px 10px",
                cursor: "pointer",
                color: "#FAF7F2",
              }}
            >
              <img
                src={CURRENT_USER.avatar_url}
                alt={CURRENT_USER.display_name}
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  backgroundColor: "#5C3D1E",
                }}
              />
              <span
                style={{ fontSize: "13px", fontWeight: 500 }}
                className="hidden md:inline"
              >
                {CURRENT_USER.display_name.split(" ")[0]}
              </span>
              <ChevronDown size={14} />
            </button>

            {profileOpen && (
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: "calc(100% + 8px)",
                  backgroundColor: "white",
                  borderRadius: "12px",
                  boxShadow: "0 8px 32px rgba(44,26,14,0.18)",
                  minWidth: "200px",
                  overflow: "hidden",
                  zIndex: 100,
                }}
              >
                <div
                  style={{
                    padding: "12px 16px",
                    borderBottom: "1px solid #F0EBE3",
                  }}
                >
                  <div
                    style={{ fontWeight: 600, fontSize: "14px", color: "#2C1A0E" }}
                  >
                    {CURRENT_USER.display_name}
                  </div>
                  <div style={{ fontSize: "12px", color: "#8C7B6B" }}>
                    @{CURRENT_USER.username}
                  </div>
                </div>
                {[
                  { href: `/profile/${CURRENT_USER.username}`, label: "My Profile" },
                  { href: "/profile/edit", label: "Edit Profile" },
                  { href: "/profile/settings", label: "Settings" },
                  { href: "/login", label: "Sign Out" },
                ].map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    style={{
                      display: "block",
                      padding: "10px 16px",
                      fontSize: "14px",
                      color: "#5C3D1E",
                      textDecoration: "none",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                        "#FAF7F2";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                        "transparent";
                    }}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "rgba(250,247,242,0.1)",
              border: "none",
              borderRadius: "8px",
              padding: "8px",
              cursor: "pointer",
              color: "rgba(250,247,242,0.8)",
              display: "flex",
              alignItems: "center",
            }}
            className="md:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Search Bar */}
      {searchOpen && (
        <div
          style={{
            borderTop: "1px solid rgba(212,140,43,0.15)",
            padding: "12px 24px",
            maxWidth: "1280px",
            margin: "0 auto",
          }}
        >
          <input
            type="text"
            placeholder="Search posts, groups, members, listings..."
            autoFocus
            style={{
              width: "100%",
              background: "rgba(250,247,242,0.1)",
              border: "1px solid rgba(212,140,43,0.3)",
              borderRadius: "8px",
              padding: "10px 16px",
              color: "#FAF7F2",
              fontSize: "14px",
              fontFamily: "inherit",
              outline: "none",
            }}
          />
        </div>
      )}

      {/* Mobile Nav */}
      {menuOpen && (
        <div
          style={{
            borderTop: "1px solid rgba(212,140,43,0.15)",
            padding: "12px 24px",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
          className="md:hidden"
        >
          {NAV_LINKS.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                color: "rgba(250,247,242,0.85)",
                padding: "10px 12px",
                borderRadius: "8px",
                fontSize: "15px",
                textDecoration: "none",
              }}
              onClick={() => setMenuOpen(false)}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
