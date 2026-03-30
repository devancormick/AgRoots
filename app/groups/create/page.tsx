"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import { ArrowLeft, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const CATEGORIES = ["crops", "livestock", "dairy", "organic", "equipment", "technology", "regional", "regenerative", "community", "business"];
const PRIVACY_OPTIONS = [
  { value: "public", label: "Public", desc: "Anyone can see and join this group" },
  { value: "private", label: "Private", desc: "Anyone can see the group, but must request to join" },
  { value: "secret", label: "Secret", desc: "Only members can see the group and its content" },
];

export default function CreateGroupPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "crops",
    privacy: "public",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const slug = form.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
    router.push(`/groups/${slug || "my-group"}`);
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

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2" }}>
      <Header />

      <div style={{ maxWidth: "640px", margin: "0 auto", padding: "32px 24px" }}>
        <Link
          href="/groups"
          style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#8C7B6B", textDecoration: "none", fontSize: "13px", marginBottom: "24px" }}
        >
          <ArrowLeft size={15} /> Back to groups
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "8px" }}>
          <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "#D48C2B", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Users size={24} color="white" />
          </div>
          <h1
            style={{
              fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
              fontSize: "28px",
              fontWeight: 700,
              color: "#2C1A0E",
            }}
          >
            Create a Group
          </h1>
        </div>
        <p style={{ color: "#8C7B6B", fontSize: "14px", marginBottom: "32px", marginLeft: "62px" }}>
          Build a community around a shared topic, region, or practice.
        </p>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 4px rgba(44,26,14,0.08)", display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 style={{ fontSize: "15px", fontWeight: 600, color: "#2C1A0E", margin: 0 }}>Group details</h2>

            <div>
              <label style={labelStyle}>Group name <span style={{ color: "#C0392B" }}>*</span></label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Kansas Wheat Growers"
                required
                maxLength={80}
                style={inputStyle}
              />
              <p style={{ fontSize: "12px", color: "#8C7B6B", marginTop: "4px" }}>{form.name.length}/80</p>
            </div>

            <div>
              <label style={labelStyle}>Description <span style={{ color: "#C0392B" }}>*</span></label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="What is this group about? Who should join?"
                required
                rows={4}
                maxLength={500}
                style={{ ...inputStyle, resize: "vertical" }}
              />
              <p style={{ fontSize: "12px", color: "#8C7B6B", marginTop: "4px" }}>{form.description.length}/500</p>
            </div>

            <div>
              <label style={labelStyle}>Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                style={inputStyle}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 4px rgba(44,26,14,0.08)" }}>
            <h2 style={{ fontSize: "15px", fontWeight: 600, color: "#2C1A0E", marginBottom: "16px" }}>Privacy</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {PRIVACY_OPTIONS.map(({ value, label, desc }) => (
                <label
                  key={value}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "14px",
                    borderRadius: "10px",
                    border: `1px solid ${form.privacy === value ? "#3A6B35" : "#E8E0D6"}`,
                    backgroundColor: form.privacy === value ? "rgba(58,107,53,0.05)" : "transparent",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="radio"
                    name="privacy"
                    value={value}
                    checked={form.privacy === value}
                    onChange={() => setForm({ ...form, privacy: value })}
                    style={{ marginTop: "2px", accentColor: "#3A6B35" }}
                  />
                  <div>
                    <p style={{ fontSize: "14px", fontWeight: 600, color: "#2C1A0E", margin: 0 }}>{label}</p>
                    <p style={{ fontSize: "12px", color: "#8C7B6B", margin: "2px 0 0" }}>{desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: "12px" }}>
            <button
              type="submit"
              style={{
                backgroundColor: "#D48C2B",
                color: "white",
                fontWeight: 700,
                fontSize: "15px",
                padding: "12px 32px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Create group
            </button>
            <Link
              href="/groups"
              style={{
                backgroundColor: "transparent",
                color: "#5C3D1E",
                fontWeight: 600,
                fontSize: "15px",
                padding: "12px 24px",
                borderRadius: "8px",
                border: "1px solid #D6CCBF",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
