"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { MOCK_ARTICLES } from "@/lib/mock-data";
import { BookOpen, Clock, Heart, Search } from "lucide-react";
import Link from "next/link";

const CATEGORIES = ["All", "Soil Health", "Livestock", "Crops", "Equipment", "Organic", "Business"];

export default function LearnPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = MOCK_ARTICLES.filter((a) => {
    const matchCat = category === "All" || a.category === category;
    const matchQ = query === "" || a.title.toLowerCase().includes(query.toLowerCase()) || a.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  const featured = MOCK_ARTICLES[6]; // tar spot article

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2", display: "flex", flexDirection: "column" }}>
      <Header />

      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg, #2C1A0E 0%, #3A6B35 100%)", padding: "56px 24px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", textAlign: "center" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              backgroundColor: "rgba(212,140,43,0.2)",
              color: "#D48C2B",
              padding: "6px 14px",
              borderRadius: "999px",
              fontSize: "12px",
              fontWeight: 600,
              marginBottom: "16px",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            <BookOpen size={13} /> Knowledge Base
          </div>
          <h1
            style={{
              fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
              fontSize: "clamp(28px, 5vw, 48px)",
              fontWeight: 700,
              color: "white",
              marginBottom: "14px",
            }}
          >
            Learn from the Field
          </h1>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.8)", maxWidth: "560px", margin: "0 auto 32px", lineHeight: "1.7" }}>
            Practical guides, agronomic research, and business resources — written by farmers, for farmers.
          </p>

          {/* Search */}
          <div style={{ position: "relative", maxWidth: "480px", margin: "0 auto" }}>
            <Search
              size={16}
              color="#8C7B6B"
              style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              style={{
                width: "100%",
                padding: "12px 14px 12px 40px",
                borderRadius: "999px",
                border: "none",
                fontSize: "14px",
                backgroundColor: "white",
                color: "#2C1A0E",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>
        </div>
      </div>

      {/* Featured article */}
      <div style={{ backgroundColor: "#F0EBE3", padding: "0 24px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "40px 0" }}>
          <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", color: "#D48C2B", marginBottom: "16px" }}>
            Featured
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "32px",
              alignItems: "center",
              backgroundColor: "white",
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
            }}
          >
            <img
              src={featured.cover_url}
              alt={featured.title}
              style={{ width: "100%", height: "280px", objectFit: "cover" }}
            />
            <div style={{ padding: "32px 32px 32px 0" }}>
              <span
                style={{
                  backgroundColor: "#E8F4F0",
                  color: "#3A6B35",
                  fontSize: "12px",
                  fontWeight: 600,
                  padding: "4px 10px",
                  borderRadius: "999px",
                }}
              >
                {featured.category}
              </span>
              <h2
                style={{
                  fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                  fontSize: "26px",
                  fontWeight: 700,
                  color: "#2C1A0E",
                  margin: "14px 0 10px",
                  lineHeight: "1.3",
                }}
              >
                {featured.title}
              </h2>
              <p style={{ fontSize: "14px", color: "#8C7B6B", lineHeight: "1.7", marginBottom: "20px" }}>{featured.excerpt}</p>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                <img src={featured.author.avatar_url} alt={featured.author.display_name} style={{ width: "32px", height: "32px", borderRadius: "50%" }} />
                <div>
                  <p style={{ fontSize: "13px", fontWeight: 600, color: "#2C1A0E", margin: 0 }}>{featured.author.display_name}</p>
                  <p style={{ fontSize: "12px", color: "#8C7B6B", margin: 0 }}>{featured.published_at} · {featured.read_time} min read</p>
                </div>
              </div>
              <Link
                href={`/learn/${featured.slug}`}
                style={{
                  display: "inline-block",
                  backgroundColor: "#D48C2B",
                  color: "white",
                  fontWeight: 600,
                  fontSize: "14px",
                  padding: "10px 24px",
                  borderRadius: "999px",
                  textDecoration: "none",
                }}
              >
                Read article
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Category filter */}
      <div style={{ borderBottom: "1px solid #E8E0D6", backgroundColor: "white", position: "sticky", top: "64px", zIndex: 30 }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", display: "flex", gap: "4px", overflowX: "auto" }}>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              style={{
                padding: "14px 18px",
                border: "none",
                backgroundColor: "transparent",
                borderBottom: category === c ? "2px solid #D48C2B" : "2px solid transparent",
                color: category === c ? "#D48C2B" : "#8C7B6B",
                fontWeight: category === c ? 600 : 400,
                fontSize: "13px",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 150ms",
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Articles grid */}
      <div style={{ flex: 1, maxWidth: "1280px", margin: "0 auto", width: "100%", padding: "40px 24px" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "64px 0" }}>
            <BookOpen size={48} color="#C8B9A8" style={{ margin: "0 auto 16px" }} />
            <p style={{ color: "#8C7B6B" }}>No articles found. Try a different search or category.</p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "24px",
            }}
          >
            {filtered.map((article) => (
              <Link
                key={article.id}
                href={`/learn/${article.slug}`}
                style={{ textDecoration: "none" }}
              >
                <div
                  style={{
                    backgroundColor: "white",
                    borderRadius: "12px",
                    overflow: "hidden",
                    boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
                    transition: "transform 200ms, box-shadow 200ms",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 12px rgba(44,26,14,0.12), 0 8px 24px rgba(44,26,14,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)";
                  }}
                >
                  <img
                    src={article.cover_url}
                    alt={article.title}
                    style={{ width: "100%", height: "180px", objectFit: "cover" }}
                  />
                  <div style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column" }}>
                    <span
                      style={{
                        backgroundColor: "#E8F4F0",
                        color: "#3A6B35",
                        fontSize: "11px",
                        fontWeight: 600,
                        padding: "3px 10px",
                        borderRadius: "999px",
                        display: "inline-block",
                        marginBottom: "10px",
                      }}
                    >
                      {article.category}
                    </span>
                    <h3
                      style={{
                        fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                        fontSize: "17px",
                        fontWeight: 700,
                        color: "#2C1A0E",
                        marginBottom: "8px",
                        lineHeight: "1.35",
                      }}
                    >
                      {article.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "13px",
                        color: "#8C7B6B",
                        lineHeight: "1.6",
                        marginBottom: "16px",
                        flex: 1,
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {article.excerpt}
                    </p>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <img src={article.author.avatar_url} alt={article.author.display_name} style={{ width: "24px", height: "24px", borderRadius: "50%" }} />
                        <span style={{ fontSize: "12px", color: "#5C3D1E", fontWeight: 500 }}>{article.author.display_name.split(" ")[0]}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "#8C7B6B" }}>
                          <Clock size={12} /> {article.read_time} min
                        </span>
                        <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "#8C7B6B" }}>
                          <Heart size={12} /> {article.likes.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
