import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { MOCK_STATS } from "@/lib/mock-data";
import Link from "next/link";

const VALUES = [
  { title: "Community First", desc: "Every decision we make is guided by what's best for the farmers and ranchers on this platform — not advertisers or investors." },
  { title: "Plain-Spoken", desc: "We communicate like a knowledgeable neighbor, not a press release. Practical, honest, and direct." },
  { title: "All Scales Welcome", desc: "From a backyard garden to a 10,000-acre operation, every person who works the land belongs here." },
  { title: "Built on Trust", desc: "We don't sell your data. We don't manipulate your feed. We build trust the slow way — by earning it." },
];

const TEAM = [
  { name: "Marcus Johnson", role: "Co-Founder & CEO", bio: "5th-generation Iowa row crop farmer turned product builder.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus&backgroundColor=b6e3f4" },
  { name: "Sarah Chen", role: "Co-Founder & COO", bio: "Rancher, veterinarian, and veteran community organizer.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah&backgroundColor=ffdfbf" },
  { name: "Roberto Gutierrez", role: "Head of Product", bio: "USDA organic farmer and former ag tech product lead.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Roberto&backgroundColor=c0aede" },
];

export default function AboutPage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2", display: "flex", flexDirection: "column" }}>
      <Header />

      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg, #2C1A0E 0%, #3A6B35 100%)", padding: "80px 24px", textAlign: "center" }}>
        <h1
          style={{
            fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 700,
            color: "white",
            marginBottom: "20px",
            maxWidth: "700px",
            margin: "0 auto 20px",
            lineHeight: "1.2",
          }}
        >
          Built by farmers, for farmers.
        </h1>
        <p style={{ fontSize: "17px", color: "rgba(255,255,255,0.85)", maxWidth: "580px", margin: "0 auto", lineHeight: "1.75" }}>
          AgRoots was founded in 2023 to give every person connected to the land a dedicated digital home — one that actually understands agriculture.
        </p>
      </div>

      {/* Stats */}
      <div style={{ backgroundColor: "#F0EBE3", padding: "48px 24px" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "32px", textAlign: "center" }}>
          {[
            { value: MOCK_STATS.members.toLocaleString(), label: "Members" },
            { value: MOCK_STATS.groups.toLocaleString(), label: "Groups" },
            { value: `${MOCK_STATS.states}`, label: "States represented" },
            { value: MOCK_STATS.posts_this_week.toLocaleString(), label: "Posts this week" },
          ].map(({ value, label }) => (
            <div key={label}>
              <p style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "42px", fontWeight: 700, color: "#2C1A0E", margin: "0 0 6px" }}>{value}</p>
              <p style={{ fontSize: "14px", color: "#8C7B6B", margin: 0 }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mission */}
      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "72px 24px", textAlign: "center" }}>
        <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", color: "#D48C2B", marginBottom: "16px" }}>Our Mission</p>
        <h2
          style={{
            fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
            fontSize: "clamp(24px, 4vw, 36px)",
            fontWeight: 700,
            color: "#2C1A0E",
            lineHeight: "1.35",
            marginBottom: "24px",
          }}
        >
          Empower the people who feed the world with the connections, knowledge, and tools they deserve.
        </h2>
        <p style={{ fontSize: "16px", color: "#5C3D1E", lineHeight: "1.8" }}>
          Agriculture is the most important industry on earth — and one of the most underserved by technology. Farmers have been connecting on Facebook groups, Craigslist, and text threads because nothing built specifically for them existed. AgRoots changes that.
        </p>
      </div>

      {/* Values */}
      <div style={{ backgroundColor: "#F0EBE3", padding: "64px 24px" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", color: "#D48C2B", marginBottom: "12px", textAlign: "center" }}>What We Believe</p>
          <h2 style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "32px", fontWeight: 700, color: "#2C1A0E", textAlign: "center", marginBottom: "48px" }}>Our values</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "24px" }}>
            {VALUES.map(({ title, desc }) => (
              <div key={title} style={{ backgroundColor: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 4px rgba(44,26,14,0.08)" }}>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#2C1A0E", marginBottom: "10px" }}>{title}</h3>
                <p style={{ fontSize: "13px", color: "#5C3D1E", lineHeight: "1.7", margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "64px 24px" }}>
        <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", color: "#D48C2B", marginBottom: "12px", textAlign: "center" }}>The Team</p>
        <h2 style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "32px", fontWeight: 700, color: "#2C1A0E", textAlign: "center", marginBottom: "48px" }}>Built by people who've been there</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }}>
          {TEAM.map(({ name, role, bio, avatar }) => (
            <div key={name} style={{ backgroundColor: "white", borderRadius: "12px", padding: "28px", textAlign: "center", boxShadow: "0 1px 4px rgba(44,26,14,0.08)" }}>
              <img src={avatar} alt={name} style={{ width: "72px", height: "72px", borderRadius: "50%", margin: "0 auto 14px", backgroundColor: "#F0EBE3" }} />
              <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#2C1A0E", margin: "0 0 4px" }}>{name}</h3>
              <p style={{ fontSize: "13px", color: "#D48C2B", fontWeight: 500, margin: "0 0 10px" }}>{role}</p>
              <p style={{ fontSize: "13px", color: "#8C7B6B", margin: 0, lineHeight: "1.6" }}>{bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ backgroundColor: "#3A6B35", padding: "64px 24px", textAlign: "center" }}>
        <h2 style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "32px", fontWeight: 700, color: "white", marginBottom: "16px" }}>
          Join {MOCK_STATS.members.toLocaleString()} farmers already on AgRoots
        </h2>
        <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "16px", marginBottom: "32px" }}>Free to join. No algorithm. Just community.</p>
        <Link href="/signup" style={{ backgroundColor: "#D48C2B", color: "white", fontWeight: 700, fontSize: "16px", padding: "14px 36px", borderRadius: "999px", textDecoration: "none", display: "inline-block" }}>
          Get started — it's free
        </Link>
      </div>

      <Footer />
    </div>
  );
}
