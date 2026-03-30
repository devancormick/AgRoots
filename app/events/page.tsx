"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import EventCard from "@/components/EventCard";
import { MOCK_EVENTS } from "@/lib/mock-data";
import { Plus } from "lucide-react";
import Link from "next/link";

const EVENT_TYPES = ["All", "In-Person", "Virtual", "Hybrid"];
const SORT_OPTIONS = ["Upcoming", "Most Attendees", "Newest"];

export default function EventsPage() {
  const [type, setType] = useState("All");
  const [sort, setSort] = useState("Upcoming");

  const filtered = MOCK_EVENTS.filter((e) => {
    if (type === "All") return true;
    return e.event_type.replace("_", "-").toLowerCase() === type.toLowerCase().replace("-", "_");
  });

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2" }}>
      <Header />

      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #2C1A0E 0%, #3A6B35 100%)",
          padding: "48px 24px",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <h1
                style={{
                  fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                  fontSize: "clamp(26px, 4vw, 42px)",
                  fontWeight: 700,
                  color: "white",
                  marginBottom: "8px",
                }}
              >
                Ag Events
              </h1>
              <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.8)" }}>
                Field days, conferences, webinars, and workshops near you
              </p>
            </div>
            <Link
              href="/events/create"
              style={{
                backgroundColor: "#D48C2B",
                color: "white",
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
              <Plus size={16} /> Create Event
            </Link>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "24px" }}>
        {/* Filters */}
        <div style={{ display: "flex", gap: "12px", marginBottom: "28px", flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ display: "flex", gap: "8px" }}>
            {EVENT_TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                style={{
                  padding: "8px 18px",
                  borderRadius: "999px",
                  border: "1.5px solid",
                  borderColor: type === t ? "#D48C2B" : "rgba(92,61,30,0.2)",
                  backgroundColor: type === t ? "#D48C2B" : "white",
                  color: type === t ? "white" : "#5C3D1E",
                  fontSize: "13px",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                {t}
              </button>
            ))}
          </div>
          <div style={{ marginLeft: "auto" }}>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              style={{
                backgroundColor: "white",
                border: "1px solid rgba(92,61,30,0.2)",
                borderRadius: "8px",
                padding: "8px 12px",
                fontSize: "13px",
                color: "#5C3D1E",
                outline: "none",
                fontFamily: "inherit",
              }}
            >
              {SORT_OPTIONS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
        </div>

        {/* Featured Event */}
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "20px",
            overflow: "hidden",
            marginBottom: "32px",
            boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
          }}
        >
          <div style={{ position: "relative", minHeight: "280px" }}>
            <img
              src={MOCK_EVENTS[0].cover_url}
              alt={MOCK_EVENTS[0].title}
              style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }}
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, transparent, rgba(44,26,14,0.3))" }} />
            <span
              style={{
                position: "absolute",
                top: "16px",
                left: "16px",
                backgroundColor: "#D48C2B",
                color: "white",
                fontSize: "12px",
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: "999px",
              }}
            >
              FEATURED
            </span>
          </div>
          <div style={{ padding: "32px" }}>
            <div
              style={{
                backgroundColor: "#E8F4F0",
                color: "#3A6B35",
                fontSize: "11px",
                fontWeight: 600,
                padding: "3px 10px",
                borderRadius: "999px",
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                marginBottom: "16px",
              }}
            >
              In-Person
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                fontSize: "24px",
                fontWeight: 700,
                color: "#2C1A0E",
                marginBottom: "12px",
                lineHeight: "1.3",
              }}
            >
              {MOCK_EVENTS[0].title}
            </h2>
            <p style={{ fontSize: "14px", color: "#5C3D1E", lineHeight: "1.6", marginBottom: "20px" }}>
              {MOCK_EVENTS[0].description}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", color: "#5C3D1E", marginBottom: "24px" }}>
              <span>📅 {MOCK_EVENTS[0].starts_at}</span>
              <span>📍 {MOCK_EVENTS[0].location_name}</span>
              <span>👥 {MOCK_EVENTS[0].rsvp_count.toLocaleString()} attending · ${MOCK_EVENTS[0].price} registration</span>
            </div>
            <button
              style={{
                backgroundColor: "#D48C2B",
                color: "white",
                border: "none",
                borderRadius: "999px",
                padding: "12px 28px",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              RSVP Now
            </button>
          </div>
        </div>

        {/* Events Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
          {filtered.slice(1).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </div>
  );
}
