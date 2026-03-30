import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { MapPin, Briefcase, ArrowRight } from "lucide-react";

const OPENINGS = [
  { title: "Senior Full-Stack Engineer", team: "Engineering", location: "Remote (US)", type: "Full-time" },
  { title: "Product Designer", team: "Design", location: "Remote (US)", type: "Full-time" },
  { title: "Agricultural Content Lead", team: "Content", location: "Remote (US)", type: "Full-time" },
  { title: "Community Manager", team: "Community", location: "Remote (US)", type: "Full-time" },
  { title: "Growth Marketing Manager", team: "Marketing", location: "Remote (US)", type: "Full-time" },
  { title: "Customer Success Specialist", team: "Support", location: "Remote (US)", type: "Full-time" },
];

const BENEFITS = [
  { title: "Remote-first", desc: "Work from anywhere in the US. We have no physical office." },
  { title: "Competitive salary", desc: "Benchmarked at the 75th percentile of market rates for every role." },
  { title: "Equity", desc: "Meaningful early-stage equity. We want everyone to share in what we're building." },
  { title: "Health, dental & vision", desc: "100% premium covered for you and your dependents." },
  { title: "Learning budget", desc: "$2,000/year for conferences, courses, books, or anything that makes you better." },
  { title: "Ag experience preferred", desc: "We actively seek candidates with farming or ranching backgrounds. It matters here." },
];

export default function CareersPage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2", display: "flex", flexDirection: "column" }}>
      <Header />

      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg, #2C1A0E 0%, #3A6B35 100%)", padding: "72px 24px", textAlign: "center" }}>
        <h1
          style={{
            fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 700,
            color: "white",
            marginBottom: "16px",
          }}
        >
          Help us build for agriculture
        </h1>
        <p style={{ fontSize: "17px", color: "rgba(255,255,255,0.85)", maxWidth: "560px", margin: "0 auto", lineHeight: "1.7" }}>
          We're a small team building the platform that every farmer and rancher deserves. Join us.
        </p>
      </div>

      {/* Benefits */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "64px 24px" }}>
        <h2 style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "30px", fontWeight: 700, color: "#2C1A0E", marginBottom: "40px", textAlign: "center" }}>
          Why AgRoots
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}>
          {BENEFITS.map(({ title, desc }) => (
            <div key={title} style={{ backgroundColor: "white", borderRadius: "12px", padding: "22px", boxShadow: "0 1px 4px rgba(44,26,14,0.08)" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#2C1A0E", marginBottom: "8px" }}>{title}</h3>
              <p style={{ fontSize: "13px", color: "#5C3D1E", lineHeight: "1.7", margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Open roles */}
      <div style={{ backgroundColor: "#F0EBE3", padding: "64px 24px" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "30px", fontWeight: 700, color: "#2C1A0E", marginBottom: "8px", textAlign: "center" }}>
            Open positions
          </h2>
          <p style={{ fontSize: "14px", color: "#8C7B6B", textAlign: "center", marginBottom: "40px" }}>
            Don't see the right role? Email us at <a href="mailto:careers@agrooots.com" style={{ color: "#3A6B35" }}>careers@agrooots.com</a>.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {OPENINGS.map(({ title, team, location, type }) => (
              <div
                key={title}
                style={{
                  backgroundColor: "white",
                  borderRadius: "12px",
                  padding: "20px 24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  boxShadow: "0 1px 4px rgba(44,26,14,0.08)",
                  gap: "16px",
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <h3 style={{ fontSize: "15px", fontWeight: 600, color: "#2C1A0E", margin: "0 0 6px" }}>{title}</h3>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "#8C7B6B" }}>
                      <Briefcase size={12} /> {team}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "#8C7B6B" }}>
                      <MapPin size={12} /> {location}
                    </span>
                    <span style={{ fontSize: "12px", color: "#3A6B35", backgroundColor: "#E8F4F0", padding: "2px 8px", borderRadius: "999px", fontWeight: 500 }}>{type}</span>
                  </div>
                </div>
                <Link
                  href="/signup"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    backgroundColor: "#D48C2B",
                    color: "white",
                    fontWeight: 600,
                    fontSize: "13px",
                    padding: "8px 18px",
                    borderRadius: "8px",
                    textDecoration: "none",
                    whiteSpace: "nowrap" as const,
                  }}
                >
                  Apply <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
