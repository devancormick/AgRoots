"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import GroupCard from "@/components/GroupCard";
import { MOCK_GROUPS } from "@/lib/mock-data";
import { Search, Plus } from "lucide-react";
import Link from "next/link";

const CATEGORIES = ["All", "Crops", "Livestock", "Organic", "Technology", "Dairy", "Regenerative", "Equipment", "Community"];

export default function GroupsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = MOCK_GROUPS.filter((g) => {
    const matchCat = category === "All" || g.category.toLowerCase() === category.toLowerCase();
    const matchSearch = g.name.toLowerCase().includes(search.toLowerCase()) || g.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2" }}>
      <Header />

      {/* Hero Banner */}
      <div
        style={{
          background: "linear-gradient(135deg, #2C1A0E 0%, #3A6B35 100%)",
          padding: "48px 24px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 700,
            color: "white",
            marginBottom: "12px",
          }}
        >
          Find Your Community
        </h1>
        <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.75)", marginBottom: "32px" }}>
          1,204 groups organized by commodity, region, and interest
        </p>
        <div style={{ maxWidth: "560px", margin: "0 auto", display: "flex", gap: "12px" }}>
          <div
            style={{
              flex: 1,
              backgroundColor: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: "12px",
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <Search size={18} color="rgba(255,255,255,0.7)" />
            <input
              type="text"
              placeholder="Search groups..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                background: "none",
                border: "none",
                outline: "none",
                color: "white",
                fontSize: "15px",
                width: "100%",
                fontFamily: "inherit",
              }}
            />
          </div>
          <Link
            href="/groups/create"
            style={{
              backgroundColor: "#D48C2B",
              color: "white",
              padding: "12px 20px",
              borderRadius: "12px",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "14px",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              whiteSpace: "nowrap",
            }}
          >
            <Plus size={16} /> Create Group
          </Link>
        </div>
      </div>

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "32px 24px" }}>
        {/* Category Filter */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "32px" }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              style={{
                padding: "8px 18px",
                borderRadius: "999px",
                border: "1.5px solid",
                borderColor: category === cat ? "#D48C2B" : "rgba(92,61,30,0.2)",
                backgroundColor: category === cat ? "#D48C2B" : "white",
                color: category === cat ? "white" : "#5C3D1E",
                fontSize: "13px",
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 150ms",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* My Groups */}
        {MOCK_GROUPS.filter((g) => g.is_member).length > 0 && (
          <div style={{ marginBottom: "40px" }}>
            <h2
              style={{
                fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                fontSize: "22px",
                fontWeight: 700,
                color: "#2C1A0E",
                marginBottom: "20px",
              }}
            >
              My Groups
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "20px" }}>
              {MOCK_GROUPS.filter((g) => g.is_member).map((group) => (
                <GroupCard key={group.id} group={group} />
              ))}
            </div>
          </div>
        )}

        {/* Discover */}
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                fontSize: "22px",
                fontWeight: 700,
                color: "#2C1A0E",
              }}
            >
              {search || category !== "All" ? `Results (${filtered.length})` : "Discover Groups"}
            </h2>
          </div>
          {filtered.length > 0 ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "20px" }}>
              {filtered.map((group) => (
                <GroupCard key={group.id} group={group} />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "64px 0", color: "#8C7B6B" }}>
              <div style={{ fontSize: "32px", marginBottom: "12px" }}>🌾</div>
              <p style={{ fontSize: "16px" }}>No groups found matching &quot;{search}&quot;</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
