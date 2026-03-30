"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import { ArrowLeft, ShoppingBag, Upload } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const CATEGORIES = ["equipment", "livestock", "feed", "seed", "land", "services", "other"];
const CONDITIONS = [
  { value: "new", label: "New" },
  { value: "used", label: "Used" },
  { value: "na", label: "N/A (services, livestock, land)" },
];
const PRICE_TYPES = [
  { value: "fixed", label: "Fixed price" },
  { value: "negotiable", label: "Negotiable" },
  { value: "contact", label: "Contact for price" },
  { value: "free", label: "Free" },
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

export default function CreateListingPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "equipment",
    condition: "used",
    price_type: "fixed",
    price: "",
    price_unit: "",
    location_state: "Iowa",
    location_county: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push("/marketplace");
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
        <Link href="/marketplace" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#8C7B6B", textDecoration: "none", fontSize: "13px", marginBottom: "24px" }}>
          <ArrowLeft size={15} /> Back to marketplace
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "8px" }}>
          <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "#D48C2B", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ShoppingBag size={24} color="white" />
          </div>
          <h1 style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "28px", fontWeight: 700, color: "#2C1A0E" }}>
            Post a Listing
          </h1>
        </div>
        <p style={{ color: "#8C7B6B", fontSize: "14px", marginBottom: "32px", marginLeft: "62px" }}>
          Sell equipment, livestock, seed, land, or services to the AgRoots community.
        </p>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Photos */}
          <div style={card}>
            <h2 style={{ fontSize: "15px", fontWeight: 600, color: "#2C1A0E", margin: 0 }}>Photos</h2>
            <div
              style={{
                border: "2px dashed #D6CCBF",
                borderRadius: "10px",
                padding: "40px 24px",
                textAlign: "center",
                cursor: "pointer",
                backgroundColor: "#FAF7F2",
              }}
            >
              <Upload size={28} color="#8C7B6B" style={{ margin: "0 auto 10px" }} />
              <p style={{ fontSize: "14px", fontWeight: 500, color: "#5C3D1E", margin: "0 0 4px" }}>Click to upload photos</p>
              <p style={{ fontSize: "12px", color: "#8C7B6B", margin: 0 }}>JPG, PNG up to 10MB each · Max 8 photos</p>
            </div>
          </div>

          {/* Details */}
          <div style={card}>
            <h2 style={{ fontSize: "15px", fontWeight: 600, color: "#2C1A0E", margin: 0 }}>Listing details</h2>
            <div>
              <label style={labelStyle}>Title <span style={{ color: "#C0392B" }}>*</span></label>
              <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Be specific — year, make, model, breed, variety..." required style={inputStyle} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div>
                <label style={labelStyle}>Category</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} style={inputStyle}>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Condition</label>
                <select value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })} style={inputStyle}>
                  {CONDITIONS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label style={labelStyle}>Description <span style={{ color: "#C0392B" }}>*</span></label>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Include key specs, hours, condition details, history, and anything a buyer would want to know." required rows={5} style={{ ...inputStyle, resize: "vertical" }} />
            </div>
          </div>

          {/* Pricing */}
          <div style={card}>
            <h2 style={{ fontSize: "15px", fontWeight: 600, color: "#2C1A0E", margin: 0 }}>Pricing</h2>
            <div>
              <label style={labelStyle}>Price type</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                {PRICE_TYPES.map(({ value, label }) => (
                  <label key={value} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px 12px", borderRadius: "8px", border: `1px solid ${form.price_type === value ? "#3A6B35" : "#E8E0D6"}`, backgroundColor: form.price_type === value ? "rgba(58,107,53,0.05)" : "transparent", cursor: "pointer", fontSize: "13px", color: "#2C1A0E" }}>
                    <input type="radio" name="price_type" value={value} checked={form.price_type === value} onChange={() => setForm({ ...form, price_type: value })} style={{ accentColor: "#3A6B35" }} />
                    {label}
                  </label>
                ))}
              </div>
            </div>
            {form.price_type !== "contact" && form.price_type !== "free" && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={labelStyle}>Price ($)</label>
                  <div style={{ position: "relative" }}>
                    <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "14px", color: "#8C7B6B" }}>$</span>
                    <input type="number" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="0" style={{ ...inputStyle, paddingLeft: "28px" }} />
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Unit (optional)</label>
                  <input type="text" value={form.price_unit} onChange={(e) => setForm({ ...form, price_unit: e.target.value })} placeholder="per head, per acre, per cwt..." style={inputStyle} />
                </div>
              </div>
            )}
          </div>

          {/* Location */}
          <div style={card}>
            <h2 style={{ fontSize: "15px", fontWeight: 600, color: "#2C1A0E", margin: 0 }}>Location</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div>
                <label style={labelStyle}>State <span style={{ color: "#C0392B" }}>*</span></label>
                <select value={form.location_state} onChange={(e) => setForm({ ...form, location_state: e.target.value })} style={inputStyle}>
                  {US_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label style={labelStyle}>County</label>
                <input type="text" value={form.location_county} onChange={(e) => setForm({ ...form, location_county: e.target.value })} placeholder="e.g. Story County" style={inputStyle} />
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "12px" }}>
            <button type="submit" style={{ backgroundColor: "#D48C2B", color: "white", fontWeight: 700, fontSize: "15px", padding: "12px 32px", borderRadius: "8px", border: "none", cursor: "pointer" }}>
              Post listing
            </button>
            <Link href="/marketplace" style={{ backgroundColor: "transparent", color: "#5C3D1E", fontWeight: 600, fontSize: "15px", padding: "12px 24px", borderRadius: "8px", border: "1px solid #D6CCBF", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
