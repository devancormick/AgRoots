import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const RULES = [
  {
    number: "01",
    title: "Be accurate and honest",
    desc: "Share what you know from real experience. If you're not sure, say so. Misinformation about agronomic practices, animal health, or market conditions can cause real harm to real operations. Correct yourself if you get something wrong.",
  },
  {
    number: "02",
    title: "Be respectful",
    desc: "Disagree with ideas, not people. Criticism of farming practices is fine — personal attacks are not. Harassment, threats, and targeted abuse will result in immediate account suspension.",
  },
  {
    number: "03",
    title: "No spam or self-promotion",
    desc: "AgRoots is a community, not an advertising channel. Don't post the same content repeatedly, don't mass-message members, and don't use the platform to push products or services without genuine community engagement. Marketplace listings belong in the Marketplace.",
  },
  {
    number: "04",
    title: "Keep it legal",
    desc: "Don't post content that facilitates illegal activity — this includes unlicensed pesticide application advice, illegal livestock sales that bypass regulatory requirements, and any activity that violates federal or state ag law.",
  },
  {
    number: "05",
    title: "Protect privacy",
    desc: "Don't post personal information about other members without their consent. Don't share private messages publicly. Don't photograph or record people at events and post without permission.",
  },
  {
    number: "06",
    title: "No hate speech or discrimination",
    desc: "AgRoots is for everyone who works the land — regardless of race, ethnicity, religion, gender, sexual orientation, national origin, disability, or farm size. Content that demeans or excludes members based on these characteristics will be removed.",
  },
  {
    number: "07",
    title: "Keep the marketplace honest",
    desc: "List only what you actually have. Describe condition accurately. Don't bait-and-switch. Fraudulent listings will result in permanent account removal and may be reported to law enforcement.",
  },
  {
    number: "08",
    title: "Respect intellectual property",
    desc: "Don't post copyrighted content without permission. Credit the source when sharing research, articles, or images that aren't yours.",
  },
];

const ENFORCEMENT = [
  { level: "Warning", desc: "First-time minor violations. Moderator reaches out directly with context." },
  { level: "Content removal", desc: "Content that violates guidelines is removed. User is notified with the reason." },
  { level: "Temporary suspension", desc: "Repeated violations or serious single offenses. Duration: 3–30 days." },
  { level: "Permanent ban", desc: "Severe violations (harassment campaigns, fraud, illegal content). No appeal." },
];

export default function GuidelinesPage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2", display: "flex", flexDirection: "column" }}>
      <Header />

      <div style={{ background: "linear-gradient(135deg, #2C1A0E 0%, #3A6B35 100%)", padding: "56px 24px" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <h1 style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "clamp(26px, 4vw, 40px)", fontWeight: 700, color: "white", marginBottom: "12px" }}>
            Community Guidelines
          </h1>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "15px", lineHeight: "1.7", maxWidth: "560px" }}>
            AgRoots works because members treat each other the way they'd want to be treated at a neighbor's kitchen table. These guidelines exist to keep that culture as we grow.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "56px 24px", flex: 1 }}>

        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {RULES.map(({ number, title, desc }) => (
            <div key={number} style={{ display: "flex", gap: "24px", padding: "32px 0", borderBottom: "1px solid #E8E0D6" }}>
              <span
                style={{
                  fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                  fontSize: "32px",
                  fontWeight: 700,
                  color: "#D48C2B",
                  lineHeight: 1,
                  flexShrink: 0,
                  width: "48px",
                }}
              >
                {number}
              </span>
              <div>
                <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#2C1A0E", marginBottom: "10px" }}>{title}</h2>
                <p style={{ fontSize: "14px", color: "#5C3D1E", lineHeight: "1.8", margin: 0 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Enforcement */}
        <div style={{ marginTop: "56px" }}>
          <h2 style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "26px", fontWeight: 700, color: "#2C1A0E", marginBottom: "8px" }}>
            Enforcement
          </h2>
          <p style={{ fontSize: "14px", color: "#8C7B6B", marginBottom: "24px", lineHeight: "1.7" }}>
            Violations are reviewed by our moderation team. We use a graduated approach based on severity and history.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {ENFORCEMENT.map(({ level, desc }) => (
              <div key={level} style={{ display: "flex", gap: "16px", alignItems: "flex-start", backgroundColor: "white", borderRadius: "10px", padding: "16px 20px", boxShadow: "0 1px 4px rgba(44,26,14,0.08)" }}>
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#D48C2B", minWidth: "160px", flexShrink: 0 }}>{level}</span>
                <span style={{ fontSize: "13px", color: "#5C3D1E", lineHeight: "1.6" }}>{desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reporting */}
        <div style={{ backgroundColor: "#F0EBE3", borderRadius: "12px", padding: "28px", marginTop: "48px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#2C1A0E", marginBottom: "10px" }}>Reporting violations</h3>
          <p style={{ fontSize: "14px", color: "#5C3D1E", lineHeight: "1.7", margin: "0 0 10px" }}>
            Use the "···" menu on any post, comment, listing, or profile to submit a report. Our moderation team reviews all reports, typically within 24 hours.
          </p>
          <p style={{ fontSize: "14px", color: "#5C3D1E", lineHeight: "1.7", margin: 0 }}>
            For urgent issues or appeals, contact us at <a href="mailto:trust@agrooots.com" style={{ color: "#3A6B35" }}>trust@agrooots.com</a>.
          </p>
        </div>

        <p style={{ fontSize: "13px", color: "#8C7B6B", marginTop: "40px", lineHeight: "1.7" }}>
          These guidelines are living rules. We'll update them as the community evolves — always with a 30-day notice period for any material changes.
        </p>
      </div>

      <Footer />
    </div>
  );
}
