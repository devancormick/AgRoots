import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Download, ExternalLink } from "lucide-react";

const COVERAGE = [
  { outlet: "AgWeb", title: "AgRoots Is the Agricultural Community Platform Farmers Have Been Waiting For", date: "March 2026", url: "#" },
  { outlet: "Farm Journal", title: "New Platform Targets Gap in Online Agricultural Communities", date: "February 2026", url: "#" },
  { outlet: "The Farmer's Advance", title: "AgRoots Reaches 40,000 Members in First Year", date: "January 2026", url: "#" },
  { outlet: "Successful Farming", title: "Where Farmers Are Connecting Online in 2026", date: "December 2025", url: "#" },
];

const RELEASES = [
  { title: "AgRoots Launches Marketplace for Agricultural Equipment, Livestock, and Land", date: "March 15, 2026" },
  { title: "AgRoots Reaches 47,000 Members Across All 50 States", date: "February 3, 2026" },
  { title: "AgRoots Introduces Real-Time Messaging for Farmer-to-Farmer Communication", date: "January 8, 2026" },
  { title: "AgRoots Launches Beta Platform for U.S. Farmers and Ranchers", date: "June 1, 2025" },
];

export default function PressPage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2", display: "flex", flexDirection: "column" }}>
      <Header />

      <div style={{ background: "linear-gradient(135deg, #2C1A0E 0%, #3A6B35 100%)", padding: "64px 24px", textAlign: "center" }}>
        <h1
          style={{
            fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 700,
            color: "white",
            marginBottom: "12px",
          }}
        >
          Press & Media
        </h1>
        <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.8)", maxWidth: "480px", margin: "0 auto" }}>
          Resources and contacts for journalists and media professionals.
        </p>
      </div>

      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "56px 24px", flex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "48px" }}>
          <div>
            {/* Media coverage */}
            <h2 style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "24px", fontWeight: 700, color: "#2C1A0E", marginBottom: "24px" }}>Media coverage</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {COVERAGE.map(({ outlet, title, date, url }) => (
                <a
                  key={title}
                  href={url}
                  style={{ display: "block", padding: "18px 0", borderBottom: "1px solid #E8E0D6", textDecoration: "none" }}
                >
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }}>
                    <div>
                      <span style={{ fontSize: "12px", fontWeight: 700, color: "#D48C2B", display: "block", marginBottom: "4px" }}>{outlet}</span>
                      <span style={{ fontSize: "15px", color: "#2C1A0E", lineHeight: "1.4", display: "block" }}>{title}</span>
                      <span style={{ fontSize: "12px", color: "#8C7B6B", marginTop: "4px", display: "block" }}>{date}</span>
                    </div>
                    <ExternalLink size={15} color="#8C7B6B" style={{ flexShrink: 0, marginTop: "4px" }} />
                  </div>
                </a>
              ))}
            </div>

            {/* Press releases */}
            <h2 style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "24px", fontWeight: 700, color: "#2C1A0E", marginBottom: "24px", marginTop: "48px" }}>Press releases</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {RELEASES.map(({ title, date }) => (
                <div key={title} style={{ padding: "16px 0", borderBottom: "1px solid #E8E0D6" }}>
                  <p style={{ fontSize: "15px", color: "#2C1A0E", margin: "0 0 4px", lineHeight: "1.4" }}>{title}</p>
                  <p style={{ fontSize: "12px", color: "#8C7B6B", margin: 0 }}>{date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 4px rgba(44,26,14,0.08)" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#2C1A0E", marginBottom: "12px" }}>Media kit</h3>
              <p style={{ fontSize: "13px", color: "#5C3D1E", lineHeight: "1.6", marginBottom: "16px" }}>
                Logos, brand guidelines, product screenshots, and founder photos.
              </p>
              <a
                href="#"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  backgroundColor: "#D48C2B",
                  color: "white",
                  fontWeight: 600,
                  fontSize: "14px",
                  padding: "10px",
                  borderRadius: "8px",
                  textDecoration: "none",
                }}
              >
                <Download size={15} /> Download kit
              </a>
            </div>

            <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 4px rgba(44,26,14,0.08)" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#2C1A0E", marginBottom: "12px" }}>Press contact</h3>
              <p style={{ fontSize: "13px", color: "#5C3D1E", lineHeight: "1.6", margin: 0 }}>
                For press inquiries, interview requests, and embargo requests:
              </p>
              <a href="mailto:press@agrooots.com" style={{ display: "block", fontSize: "14px", fontWeight: 600, color: "#3A6B35", marginTop: "10px" }}>
                press@agrooots.com
              </a>
            </div>

            <div style={{ backgroundColor: "#F0EBE3", borderRadius: "12px", padding: "20px" }}>
              <p style={{ fontSize: "13px", fontWeight: 600, color: "#2C1A0E", margin: "0 0 4px" }}>Company facts</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "10px" }}>
                {[
                  ["Founded", "2025"],
                  ["Headquarters", "Remote (US)"],
                  ["Members", "47,800+"],
                  ["States", "All 50"],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "12px", color: "#8C7B6B" }}>{k}</span>
                    <span style={{ fontSize: "12px", fontWeight: 600, color: "#2C1A0E" }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
