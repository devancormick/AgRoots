import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { Check } from "lucide-react";

const FREE_FEATURES = [
  "Full community feed access",
  "Join up to 10 groups",
  "Post discussions, questions, and tips",
  "Browse the marketplace",
  "Attend events",
  "Direct messaging",
  "Public profile",
];

const PREMIUM_FEATURES = [
  "Everything in Free",
  "Unlimited group memberships",
  "Promoted marketplace listings",
  "Advanced analytics on your posts",
  "Priority support",
  "Early access to new features",
  "Verified producer badge",
  "Export your data anytime",
];

const FAQ = [
  { q: "Can I cancel anytime?", a: "Yes. Cancel anytime from your account settings. You'll retain access until the end of your billing period." },
  { q: "Is there a free trial for Premium?", a: "Yes — Premium comes with a 30-day free trial. No credit card required to start." },
  { q: "What payment methods do you accept?", a: "We accept all major credit cards and PayPal." },
  { q: "Do you offer discounts for beginning farmers?", a: "Yes — contact us at support@agrooots.com with proof of enrollment in a beginning farmer program for a 50% discount." },
  { q: "Can I switch between plans?", a: "Yes. Upgrade or downgrade at any time. Upgrades take effect immediately; downgrades take effect at the next billing cycle." },
];

export default function PricingPage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2", display: "flex", flexDirection: "column" }}>
      <Header />

      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg, #2C1A0E 0%, #3A6B35 100%)", padding: "64px 24px", textAlign: "center" }}>
        <h1
          style={{
            fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 700,
            color: "white",
            marginBottom: "14px",
          }}
        >
          Simple, honest pricing
        </h1>
        <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.8)", maxWidth: "500px", margin: "0 auto" }}>
          The community is free. Premium is for those who want more.
        </p>
      </div>

      {/* Plans */}
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "64px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px", alignItems: "start" }}>
          {/* Free */}
          <div style={{ backgroundColor: "white", borderRadius: "16px", padding: "32px", boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)" }}>
            <p style={{ fontSize: "13px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", color: "#8C7B6B", marginBottom: "8px" }}>Free</p>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "4px", marginBottom: "6px" }}>
              <span style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "48px", fontWeight: 700, color: "#2C1A0E", lineHeight: 1 }}>$0</span>
            </div>
            <p style={{ fontSize: "13px", color: "#8C7B6B", marginBottom: "28px" }}>Forever free. No credit card needed.</p>
            <Link
              href="/signup"
              style={{
                display: "block",
                textAlign: "center",
                backgroundColor: "#F0EBE3",
                color: "#2C1A0E",
                fontWeight: 700,
                fontSize: "15px",
                padding: "12px",
                borderRadius: "8px",
                textDecoration: "none",
                marginBottom: "28px",
              }}
            >
              Get started free
            </Link>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {FREE_FEATURES.map((f) => (
                <div key={f} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                  <Check size={16} color="#3A6B35" style={{ flexShrink: 0, marginTop: "1px" }} />
                  <span style={{ fontSize: "14px", color: "#5C3D1E" }}>{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Premium */}
          <div
            style={{
              backgroundColor: "#2C1A0E",
              borderRadius: "16px",
              padding: "32px",
              boxShadow: "0 8px 32px rgba(44,26,14,0.25)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                backgroundColor: "#D48C2B",
                color: "white",
                fontSize: "11px",
                fontWeight: 700,
                padding: "4px 10px",
                borderRadius: "999px",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Most popular
            </div>
            <p style={{ fontSize: "13px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", color: "#D48C2B", marginBottom: "8px" }}>Premium</p>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "4px", marginBottom: "2px" }}>
              <span style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "48px", fontWeight: 700, color: "white", lineHeight: 1 }}>$9</span>
              <span style={{ fontSize: "16px", color: "rgba(255,255,255,0.6)", marginBottom: "6px" }}>.99/mo</span>
            </div>
            <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", marginBottom: "28px" }}>Or $99/year — save 18%</p>
            <Link
              href="/signup"
              style={{
                display: "block",
                textAlign: "center",
                backgroundColor: "#D48C2B",
                color: "white",
                fontWeight: 700,
                fontSize: "15px",
                padding: "12px",
                borderRadius: "8px",
                textDecoration: "none",
                marginBottom: "28px",
              }}
            >
              Start 30-day free trial
            </Link>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {PREMIUM_FEATURES.map((f) => (
                <div key={f} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                  <Check size={16} color="#D48C2B" style={{ flexShrink: 0, marginTop: "1px" }} />
                  <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.85)" }}>{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div style={{ backgroundColor: "#F0EBE3", padding: "64px 24px" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "30px", fontWeight: 700, color: "#2C1A0E", textAlign: "center", marginBottom: "40px" }}>
            Frequently asked questions
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {FAQ.map(({ q, a }) => (
              <div key={q} style={{ borderBottom: "1px solid #D6CCBF", padding: "20px 0" }}>
                <p style={{ fontSize: "15px", fontWeight: 600, color: "#2C1A0E", margin: "0 0 8px" }}>{q}</p>
                <p style={{ fontSize: "14px", color: "#5C3D1E", margin: 0, lineHeight: "1.7" }}>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
