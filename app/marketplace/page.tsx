"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import ListingCard from "@/components/ListingCard";
import { MOCK_LISTINGS } from "@/lib/mock-data";
import { Plus, SlidersHorizontal } from "lucide-react";
import Link from "next/link";

const CATEGORIES = ["All", "Equipment", "Livestock", "Feed", "Seed", "Land", "Services", "Other"];
const CONDITIONS = ["All", "New", "Used"];
const POSTED_WITHIN = ["Any time", "Last 24h", "Last 7 days", "Last 30 days"];

export default function MarketplacePage() {
  const [category, setCategory] = useState("All");
  const [condition, setCondition] = useState("All");
  const [sort, setSort] = useState("Newest");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = MOCK_LISTINGS.filter((l) => {
    const matchCat = category === "All" || l.category.toLowerCase() === category.toLowerCase();
    const matchCond = condition === "All" || l.condition.toLowerCase() === condition.toLowerCase();
    return matchCat && matchCond;
  });

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2" }}>
      <Header />

      {/* Page Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #2C1A0E 0%, #D48C2B 100%)",
          padding: "40px 24px",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <h1
                style={{
                  fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                  fontSize: "clamp(26px, 4vw, 40px)",
                  fontWeight: 700,
                  color: "white",
                  marginBottom: "8px",
                }}
              >
                Ag Marketplace
              </h1>
              <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.8)" }}>
                Equipment, livestock, seed, land, and services — direct from farmers
              </p>
            </div>
            <Link
              href="/marketplace/create"
              style={{
                backgroundColor: "white",
                color: "#D48C2B",
                fontWeight: 700,
                fontSize: "14px",
                padding: "12px 24px",
                borderRadius: "999px",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <Plus size={16} /> Post a Listing
            </Link>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "24px" }}>
        {/* Filters Row */}
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "16px",
            padding: "16px 20px",
            marginBottom: "24px",
            boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
            display: "flex",
            gap: "12px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", gap: "8px", flex: 1, flexWrap: "wrap" }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                style={{
                  padding: "7px 16px",
                  borderRadius: "999px",
                  border: "1.5px solid",
                  borderColor: category === cat ? "#D48C2B" : "rgba(92,61,30,0.2)",
                  backgroundColor: category === cat ? "#D48C2B" : "transparent",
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
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              style={{
                backgroundColor: "#F0EBE3",
                border: "1px solid rgba(92,61,30,0.2)",
                borderRadius: "8px",
                padding: "8px 12px",
                fontSize: "13px",
                color: "#5C3D1E",
                cursor: "pointer",
                outline: "none",
                fontFamily: "inherit",
              }}
            >
              {["Newest", "Oldest", "Price: Low to High", "Price: High to Low"].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <button
              onClick={() => setShowFilters(!showFilters)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 16px",
                borderRadius: "8px",
                border: "1.5px solid rgba(92,61,30,0.2)",
                backgroundColor: showFilters ? "#F0EBE3" : "transparent",
                color: "#5C3D1E",
                fontSize: "13px",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              <SlidersHorizontal size={14} /> Filters
            </button>
          </div>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "16px",
              padding: "20px",
              marginBottom: "24px",
              boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "20px",
            }}
          >
            <div>
              <label style={{ fontSize: "12px", fontWeight: 600, color: "#8C7B6B", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: "8px" }}>
                Condition
              </label>
              <div style={{ display: "flex", gap: "8px" }}>
                {CONDITIONS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCondition(c)}
                    style={{
                      padding: "6px 14px",
                      borderRadius: "999px",
                      border: "1.5px solid",
                      borderColor: condition === c ? "#D48C2B" : "rgba(92,61,30,0.2)",
                      backgroundColor: condition === c ? "#D48C2B" : "transparent",
                      color: condition === c ? "white" : "#5C3D1E",
                      fontSize: "12px",
                      fontWeight: 500,
                      cursor: "pointer",
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: 600, color: "#8C7B6B", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: "8px" }}>
                Price Range
              </label>
              <div style={{ display: "flex", gap: "8px" }}>
                <input
                  type="number"
                  placeholder="Min $"
                  style={{
                    backgroundColor: "#F0EBE3",
                    border: "1px solid rgba(92,61,30,0.2)",
                    borderRadius: "8px",
                    padding: "8px 10px",
                    fontSize: "13px",
                    width: "80px",
                    outline: "none",
                    fontFamily: "inherit",
                  }}
                />
                <input
                  type="number"
                  placeholder="Max $"
                  style={{
                    backgroundColor: "#F0EBE3",
                    border: "1px solid rgba(92,61,30,0.2)",
                    borderRadius: "8px",
                    padding: "8px 10px",
                    fontSize: "13px",
                    width: "80px",
                    outline: "none",
                    fontFamily: "inherit",
                  }}
                />
              </div>
            </div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: 600, color: "#8C7B6B", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: "8px" }}>
                Posted Within
              </label>
              <select
                style={{
                  backgroundColor: "#F0EBE3",
                  border: "1px solid rgba(92,61,30,0.2)",
                  borderRadius: "8px",
                  padding: "8px 12px",
                  fontSize: "13px",
                  color: "#5C3D1E",
                  outline: "none",
                  fontFamily: "inherit",
                  width: "100%",
                }}
              >
                {POSTED_WITHIN.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
          </div>
        )}

        {/* Results */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <p style={{ fontSize: "14px", color: "#8C7B6B" }}>
            Showing <strong style={{ color: "#2C1A0E" }}>{filtered.length}</strong> listings
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
          {filtered.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "64px 0", color: "#8C7B6B" }}>
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>🔍</div>
            <p style={{ fontSize: "16px" }}>No listings found with the current filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
