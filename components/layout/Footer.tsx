import Link from "next/link";
import { Sprout } from "lucide-react";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#2C1A0E",
        color: "rgba(250,247,242,0.7)",
        padding: "48px 24px 32px",
        marginTop: "auto",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "40px",
            marginBottom: "48px",
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "12px",
              }}
            >
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  backgroundColor: "#D48C2B",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Sprout size={16} color="white" />
              </div>
              <span
                style={{
                  fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                  fontWeight: 700,
                  fontSize: "20px",
                  color: "#FAF7F2",
                }}
              >
                AgRoots
              </span>
            </div>
            <p style={{ fontSize: "13px", lineHeight: "1.7", maxWidth: "220px" }}>
              Grow Together. Grow Smarter.
            </p>
            <p style={{ fontSize: "12px", marginTop: "8px", opacity: 0.6 }}>
              The community built for everyone who works the land.
            </p>
          </div>

          {/* Community */}
          <div>
            <h4
              style={{
                color: "#FAF7F2",
                fontSize: "14px",
                fontWeight: 600,
                marginBottom: "16px",
                fontFamily: "var(--font-ui, DM Sans, sans-serif)",
              }}
            >
              Community
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { href: "/feed", label: "Feed" },
                { href: "/groups", label: "Groups" },
                { href: "/events", label: "Events" },
                { href: "/marketplace", label: "Marketplace" },
                { href: "/learn", label: "Learn" },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  style={{
                    fontSize: "13px",
                    color: "rgba(250,247,242,0.65)",
                    textDecoration: "none",
                  }}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4
              style={{
                color: "#FAF7F2",
                fontSize: "14px",
                fontWeight: 600,
                marginBottom: "16px",
                fontFamily: "var(--font-ui, DM Sans, sans-serif)",
              }}
            >
              Company
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { href: "/about", label: "About" },
                { href: "/pricing", label: "Pricing" },
                { href: "/careers", label: "Careers" },
                { href: "/blog", label: "Blog" },
                { href: "/press", label: "Press" },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  style={{
                    fontSize: "13px",
                    color: "rgba(250,247,242,0.65)",
                    textDecoration: "none",
                  }}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4
              style={{
                color: "#FAF7F2",
                fontSize: "14px",
                fontWeight: 600,
                marginBottom: "16px",
                fontFamily: "var(--font-ui, DM Sans, sans-serif)",
              }}
            >
              Legal
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { href: "/privacy", label: "Privacy Policy" },
                { href: "/terms", label: "Terms of Service" },
                { href: "/cookies", label: "Cookie Policy" },
                { href: "/guidelines", label: "Community Guidelines" },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  style={{
                    fontSize: "13px",
                    color: "rgba(250,247,242,0.65)",
                    textDecoration: "none",
                  }}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(250,247,242,0.1)",
            paddingTop: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <p style={{ fontSize: "12px" }}>
            © 2026 AgRoots, Inc. All rights reserved.
          </p>
          <p style={{ fontSize: "12px", opacity: 0.6 }}>
            47,832 farmers & ranchers strong
          </p>
        </div>
      </div>
    </footer>
  );
}
