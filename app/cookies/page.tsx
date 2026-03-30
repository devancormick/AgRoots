import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const COOKIE_TYPES = [
  {
    name: "Essential cookies",
    required: true,
    desc: "Required for the platform to function. These cannot be disabled.",
    examples: [
      { name: "session", purpose: "Maintains your login session across page loads" },
      { name: "csrf_token", purpose: "Protects against cross-site request forgery attacks" },
      { name: "cookie_consent", purpose: "Stores your cookie preferences" },
    ],
  },
  {
    name: "Functional cookies",
    required: false,
    desc: "Enable enhanced features and personalization. Disabling these may affect your experience.",
    examples: [
      { name: "ui_theme", purpose: "Remembers your display preferences" },
      { name: "feed_filter", purpose: "Remembers your feed filter selections" },
      { name: "draft_post", purpose: "Saves post drafts locally before publishing" },
    ],
  },
  {
    name: "Analytics cookies",
    required: false,
    desc: "Help us understand how users interact with the platform so we can improve it. No personally identifiable information is shared with analytics providers.",
    examples: [
      { name: "ph_session", purpose: "PostHog analytics — anonymous usage patterns" },
      { name: "ph_id", purpose: "PostHog — anonymous user identifier for session tracking" },
    ],
  },
];

export default function CookiesPage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2", display: "flex", flexDirection: "column" }}>
      <Header />

      <div style={{ background: "linear-gradient(135deg, #2C1A0E 0%, #3A6B35 100%)", padding: "56px 24px" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <h1 style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "clamp(26px, 4vw, 40px)", fontWeight: 700, color: "white", marginBottom: "10px" }}>
            Cookie Policy
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>Last updated: April 1, 2026</p>
        </div>
      </div>

      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "56px 24px", flex: 1 }}>
        <p style={{ fontSize: "15px", color: "#5C3D1E", lineHeight: "1.8", marginBottom: "40px" }}>
          AgRoots uses cookies and similar technologies to operate the platform, remember your preferences, and understand how users interact with our service. This policy explains what we use and why.
        </p>

        <h2 style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "22px", fontWeight: 700, color: "#2C1A0E", marginBottom: "28px" }}>What cookies we use</h2>

        {COOKIE_TYPES.map(({ name, required, desc, examples }) => (
          <div key={name} style={{ marginBottom: "40px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
              <h3 style={{ fontSize: "17px", fontWeight: 700, color: "#2C1A0E", margin: 0 }}>{name}</h3>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  padding: "2px 8px",
                  borderRadius: "999px",
                  backgroundColor: required ? "rgba(192,57,43,0.1)" : "#E8F4F0",
                  color: required ? "#C0392B" : "#3A6B35",
                }}
              >
                {required ? "Required" : "Optional"}
              </span>
            </div>
            <p style={{ fontSize: "14px", color: "#5C3D1E", lineHeight: "1.7", marginBottom: "16px" }}>{desc}</p>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
              <thead>
                <tr style={{ backgroundColor: "#F0EBE3" }}>
                  <th style={{ textAlign: "left", padding: "10px 14px", color: "#5C3D1E", fontWeight: 600, borderRadius: "6px 0 0 0" }}>Cookie name</th>
                  <th style={{ textAlign: "left", padding: "10px 14px", color: "#5C3D1E", fontWeight: 600, borderRadius: "0 6px 0 0" }}>Purpose</th>
                </tr>
              </thead>
              <tbody>
                {examples.map(({ name: cname, purpose }) => (
                  <tr key={cname} style={{ borderBottom: "1px solid #E8E0D6" }}>
                    <td style={{ padding: "10px 14px", color: "#2C1A0E", fontFamily: "monospace", fontSize: "12px" }}>{cname}</td>
                    <td style={{ padding: "10px 14px", color: "#5C3D1E" }}>{purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}

        <div style={{ backgroundColor: "#F0EBE3", borderRadius: "12px", padding: "24px", marginTop: "8px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#2C1A0E", marginBottom: "10px" }}>Managing your preferences</h3>
          <p style={{ fontSize: "14px", color: "#5C3D1E", lineHeight: "1.7", margin: "0 0 10px" }}>
            You can disable optional cookies at any time via your browser settings. Most browsers allow you to view, delete, and block cookies from specific sites.
          </p>
          <p style={{ fontSize: "14px", color: "#5C3D1E", lineHeight: "1.7", margin: 0 }}>
            Note that disabling functional or analytics cookies will not affect your ability to use the core features of AgRoots, but may impact some personalization features.
          </p>
        </div>

        <div style={{ marginTop: "40px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#2C1A0E", marginBottom: "10px" }}>Questions</h3>
          <p style={{ fontSize: "14px", color: "#5C3D1E", lineHeight: "1.7" }}>
            Contact us at <a href="mailto:privacy@agrooots.com" style={{ color: "#3A6B35" }}>privacy@agrooots.com</a> for any cookie-related questions.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
