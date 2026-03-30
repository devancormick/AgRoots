"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import { CURRENT_USER } from "@/lib/mock-data";
import { ArrowLeft, Camera, CheckCircle } from "lucide-react";
import Link from "next/link";

const FARM_TYPES = [
  { value: "row_crop", label: "Row Crops" },
  { value: "livestock", label: "Livestock" },
  { value: "dairy", label: "Dairy" },
  { value: "organic", label: "Organic" },
  { value: "vegetable", label: "Vegetables" },
  { value: "grain", label: "Grain" },
  { value: "regenerative", label: "Regenerative" },
  { value: "hobby", label: "Hobby Farm" },
];

const US_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut",
  "Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa",
  "Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan",
  "Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire",
  "New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio",
  "Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota",
  "Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia",
  "Wisconsin","Wyoming",
];

export default function EditProfilePage() {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    display_name: CURRENT_USER.display_name,
    bio: CURRENT_USER.bio,
    location_state: CURRENT_USER.location_state,
    location_county: CURRENT_USER.location_county,
    farm_type: CURRENT_USER.farm_type as string[],
  });

  function toggleFarmType(v: string) {
    setForm((prev) => ({
      ...prev,
      farm_type: prev.farm_type.includes(v)
        ? prev.farm_type.filter((t) => t !== v)
        : [...prev.farm_type, v],
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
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

      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "32px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px" }}>
          <Link
            href={`/profile/${CURRENT_USER.username}`}
            style={{ display: "flex", alignItems: "center", gap: "6px", color: "#8C7B6B", textDecoration: "none", fontSize: "13px" }}
          >
            <ArrowLeft size={15} /> Back to profile
          </Link>
        </div>

        <h1
          style={{
            fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
            fontSize: "28px",
            fontWeight: 700,
            color: "#2C1A0E",
            marginBottom: "8px",
          }}
        >
          Edit Profile
        </h1>
        <p style={{ color: "#8C7B6B", fontSize: "14px", marginBottom: "32px" }}>
          Update your profile information visible to the community.
        </p>

        {saved && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              backgroundColor: "rgba(58,107,53,0.1)",
              border: "1px solid rgba(58,107,53,0.3)",
              borderRadius: "10px",
              padding: "12px 16px",
              marginBottom: "24px",
              color: "#3A6B35",
              fontSize: "14px",
              fontWeight: 500,
            }}
          >
            <CheckCircle size={18} /> Profile saved successfully
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Avatar */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "24px",
              marginBottom: "16px",
              boxShadow: "0 1px 4px rgba(44,26,14,0.08)",
            }}
          >
            <h2 style={{ fontSize: "15px", fontWeight: 600, color: "#2C1A0E", marginBottom: "16px" }}>Profile photo</h2>
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              <div style={{ position: "relative" }}>
                <img
                  src={CURRENT_USER.avatar_url}
                  alt={CURRENT_USER.display_name}
                  style={{ width: "80px", height: "80px", borderRadius: "50%", backgroundColor: "#F0EBE3" }}
                />
                <button
                  type="button"
                  style={{
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    backgroundColor: "#D48C2B",
                    border: "2px solid white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <Camera size={13} color="white" />
                </button>
              </div>
              <div>
                <p style={{ fontSize: "13px", fontWeight: 500, color: "#2C1A0E", marginBottom: "4px" }}>Upload a new photo</p>
                <p style={{ fontSize: "12px", color: "#8C7B6B" }}>JPG, PNG or GIF. Max 5MB.</p>
              </div>
            </div>
          </div>

          {/* Basic info */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "24px",
              marginBottom: "16px",
              boxShadow: "0 1px 4px rgba(44,26,14,0.08)",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <h2 style={{ fontSize: "15px", fontWeight: 600, color: "#2C1A0E", margin: 0 }}>Basic information</h2>

            <div>
              <label style={labelStyle}>Display name</label>
              <input
                type="text"
                value={form.display_name}
                onChange={(e) => setForm({ ...form, display_name: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Bio</label>
              <textarea
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                rows={4}
                style={{ ...inputStyle, resize: "vertical" }}
              />
              <p style={{ fontSize: "12px", color: "#8C7B6B", marginTop: "4px" }}>{form.bio.length}/300 characters</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div>
                <label style={labelStyle}>State</label>
                <select
                  value={form.location_state}
                  onChange={(e) => setForm({ ...form, location_state: e.target.value })}
                  style={inputStyle}
                >
                  {US_STATES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>County</label>
                <input
                  type="text"
                  value={form.location_county}
                  onChange={(e) => setForm({ ...form, location_county: e.target.value })}
                  placeholder="e.g. Story County"
                  style={inputStyle}
                />
              </div>
            </div>
          </div>

          {/* Farm type */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "24px",
              marginBottom: "24px",
              boxShadow: "0 1px 4px rgba(44,26,14,0.08)",
            }}
          >
            <h2 style={{ fontSize: "15px", fontWeight: 600, color: "#2C1A0E", marginBottom: "4px" }}>Operation type</h2>
            <p style={{ fontSize: "12px", color: "#8C7B6B", marginBottom: "16px" }}>Select all that apply to your operation.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {FARM_TYPES.map(({ value, label }) => {
                const active = form.farm_type.includes(value);
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => toggleFarmType(value)}
                    style={{
                      padding: "7px 14px",
                      borderRadius: "999px",
                      border: `1px solid ${active ? "#3A6B35" : "#D6CCBF"}`,
                      backgroundColor: active ? "#E8F4F0" : "transparent",
                      color: active ? "#3A6B35" : "#5C3D1E",
                      fontSize: "13px",
                      fontWeight: active ? 600 : 400,
                      cursor: "pointer",
                    }}
                  >
                    {label}
                  </button>
                );
              })}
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
              Save changes
            </button>
            <Link
              href={`/profile/${CURRENT_USER.username}`}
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
