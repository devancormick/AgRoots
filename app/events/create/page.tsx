"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import { ArrowLeft, CalendarDays } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const EVENT_TYPES = [
  { value: "in_person", label: "In-Person", desc: "Event takes place at a physical location" },
  { value: "virtual", label: "Virtual", desc: "Online event with a meeting link" },
  { value: "hybrid", label: "Hybrid", desc: "Both in-person and online attendance" },
];

export default function CreateEventPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    description: "",
    event_type: "in_person",
    location_name: "",
    location_address: "",
    virtual_link: "",
    date: "",
    start_time: "",
    end_time: "",
    price: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push("/events");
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
    fontFamily: "inherit",
  };

  const labelStyle = {
    display: "block" as const,
    fontSize: "13px",
    fontWeight: 500 as const,
    color: "#5C3D1E",
    marginBottom: "6px",
  };

  const card = {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 1px 4px rgba(44,26,14,0.08)",
    display: "flex" as const,
    flexDirection: "column" as const,
    gap: "16px",
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2" }}>
      <Header />

      <div style={{ maxWidth: "680px", margin: "0 auto", padding: "32px 24px" }}>
        <Link
          href="/events"
          style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#8C7B6B", textDecoration: "none", fontSize: "13px", marginBottom: "24px" }}
        >
          <ArrowLeft size={15} /> Back to events
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "8px" }}>
          <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "#D48C2B", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <CalendarDays size={24} color="white" />
          </div>
          <h1
            style={{
              fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
              fontSize: "28px",
              fontWeight: 700,
              color: "#2C1A0E",
            }}
          >
            Create an Event
          </h1>
        </div>
        <p style={{ color: "#8C7B6B", fontSize: "14px", marginBottom: "32px", marginLeft: "62px" }}>
          Host a field day, webinar, workshop, or auction.
        </p>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Basic details */}
          <div style={card}>
            <h2 style={{ fontSize: "15px", fontWeight: 600, color: "#2C1A0E", margin: 0 }}>Event details</h2>
            <div>
              <label style={labelStyle}>Event title <span style={{ color: "#C0392B" }}>*</span></label>
              <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Annual Soil Health Field Day" required style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Description <span style={{ color: "#C0392B" }}>*</span></label>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What will attendees learn or experience?" required rows={4} style={{ ...inputStyle, resize: "vertical" }} />
            </div>
          </div>

          {/* Event type */}
          <div style={{ ...card, gap: "12px" }}>
            <h2 style={{ fontSize: "15px", fontWeight: 600, color: "#2C1A0E", margin: 0 }}>Event type</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {EVENT_TYPES.map(({ value, label, desc }) => (
                <label
                  key={value}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 14px",
                    borderRadius: "10px",
                    border: `1px solid ${form.event_type === value ? "#3A6B35" : "#E8E0D6"}`,
                    backgroundColor: form.event_type === value ? "rgba(58,107,53,0.05)" : "transparent",
                    cursor: "pointer",
                  }}
                >
                  <input type="radio" name="event_type" value={value} checked={form.event_type === value} onChange={() => setForm({ ...form, event_type: value })} style={{ marginTop: "2px", accentColor: "#3A6B35" }} />
                  <div>
                    <p style={{ fontSize: "13px", fontWeight: 600, color: "#2C1A0E", margin: 0 }}>{label}</p>
                    <p style={{ fontSize: "12px", color: "#8C7B6B", margin: "1px 0 0" }}>{desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Date & time */}
          <div style={card}>
            <h2 style={{ fontSize: "15px", fontWeight: 600, color: "#2C1A0E", margin: 0 }}>Date & time</h2>
            <div>
              <label style={labelStyle}>Date <span style={{ color: "#C0392B" }}>*</span></label>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required style={inputStyle} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div>
                <label style={labelStyle}>Start time</label>
                <input type="time" value={form.start_time} onChange={(e) => setForm({ ...form, start_time: e.target.value })} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>End time</label>
                <input type="time" value={form.end_time} onChange={(e) => setForm({ ...form, end_time: e.target.value })} style={inputStyle} />
              </div>
            </div>
          </div>

          {/* Location */}
          <div style={card}>
            <h2 style={{ fontSize: "15px", fontWeight: 600, color: "#2C1A0E", margin: 0 }}>Location</h2>
            {(form.event_type === "in_person" || form.event_type === "hybrid") && (
              <>
                <div>
                  <label style={labelStyle}>Venue name</label>
                  <input type="text" value={form.location_name} onChange={(e) => setForm({ ...form, location_name: e.target.value })} placeholder="e.g. Iowa State Fairgrounds" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Address</label>
                  <input type="text" value={form.location_address} onChange={(e) => setForm({ ...form, location_address: e.target.value })} placeholder="Street address, city, state" style={inputStyle} />
                </div>
              </>
            )}
            {(form.event_type === "virtual" || form.event_type === "hybrid") && (
              <div>
                <label style={labelStyle}>Meeting link</label>
                <input type="url" value={form.virtual_link} onChange={(e) => setForm({ ...form, virtual_link: e.target.value })} placeholder="https://zoom.us/j/..." style={inputStyle} />
              </div>
            )}
          </div>

          {/* Tickets */}
          <div style={card}>
            <h2 style={{ fontSize: "15px", fontWeight: 600, color: "#2C1A0E", margin: 0 }}>Tickets</h2>
            <div>
              <label style={labelStyle}>Ticket price (leave blank if free)</label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "14px", color: "#8C7B6B" }}>$</span>
                <input type="number" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="0.00" style={{ ...inputStyle, paddingLeft: "28px" }} />
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "12px" }}>
            <button type="submit" style={{ backgroundColor: "#D48C2B", color: "white", fontWeight: 700, fontSize: "15px", padding: "12px 32px", borderRadius: "8px", border: "none", cursor: "pointer" }}>
              Publish event
            </button>
            <Link href="/events" style={{ backgroundColor: "transparent", color: "#5C3D1E", fontWeight: 600, fontSize: "15px", padding: "12px 24px", borderRadius: "8px", border: "1px solid #D6CCBF", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
