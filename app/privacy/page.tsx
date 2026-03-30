import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const SECTIONS = [
  {
    title: "Information We Collect",
    content: `We collect information you provide directly to us, such as when you create an account, fill out your profile, post content, or contact us for support.

**Account information:** Name, email address, password, username, and profile details including bio, location, and farm type.

**Content:** Posts, comments, messages, and any other content you create or share on AgRoots.

**Usage data:** Information about how you interact with the platform, including pages visited, features used, and time spent.

**Device information:** Browser type, operating system, IP address, and device identifiers.

We do not collect or sell your data to advertisers. We do not build advertising profiles on our users.`,
  },
  {
    title: "How We Use Your Information",
    content: `We use the information we collect to:

• Operate, maintain, and improve the AgRoots platform
• Create and manage your account
• Process transactions (Premium subscriptions)
• Send transactional emails (account notifications, password resets)
• Send the weekly digest and other notifications you opt into
• Respond to support requests
• Monitor for and prevent fraud, spam, and abuse
• Comply with legal obligations

We do not sell, rent, or share your personal information with third parties for their marketing purposes.`,
  },
  {
    title: "Information Sharing",
    content: `We share your information only in these limited circumstances:

**With other users:** Your profile, posts, and activity are visible to other AgRoots members as configured by your privacy settings.

**Service providers:** We share data with trusted vendors who help us operate the platform (hosting, email delivery, payment processing). These vendors are contractually required to protect your data.

**Legal requirements:** We may disclose information if required by law, court order, or to protect the safety of our users.

**Business transfers:** In the event of a merger, acquisition, or sale of assets, your information may be transferred. We will notify you before this occurs.`,
  },
  {
    title: "Data Retention",
    content: `We retain your account information for as long as your account is active or as needed to provide services. You may request deletion of your account at any time via Settings → Account → Delete account.

Upon account deletion:
• Your profile and posts will be removed within 30 days
• Messages may be retained as part of other users' conversation history
• Aggregate analytics (not linked to you personally) may be retained indefinitely
• We may retain certain information for legal compliance for up to 7 years`,
  },
  {
    title: "Cookies",
    content: `We use cookies and similar tracking technologies to operate the platform. See our Cookie Policy for full details.

Essential cookies are required for the platform to function. You may disable non-essential cookies at any time via your browser settings or the cookie preference center, though this may affect some features.`,
  },
  {
    title: "Your Rights",
    content: `You have the right to:

• **Access** your personal data at any time via your profile settings
• **Correct** inaccurate information in your account
• **Delete** your account and associated data
• **Export** your data (available in Settings)
• **Opt out** of non-essential emails via notification settings
• **Object** to certain data processing activities

To exercise these rights or submit a data request, contact us at privacy@agrooots.com.`,
  },
  {
    title: "Security",
    content: `We use industry-standard security measures including encryption at rest and in transit, bcrypt password hashing, rate limiting, and regular security audits.

No method of electronic transmission or storage is 100% secure. We will notify you promptly if a breach occurs that affects your personal data.`,
  },
  {
    title: "Children's Privacy",
    content: `AgRoots is not intended for users under 13 years of age. We do not knowingly collect personal information from children under 13. If you believe a child under 13 has provided us with personal information, please contact us at privacy@agrooots.com and we will delete it promptly.`,
  },
  {
    title: "Changes to This Policy",
    content: `We may update this Privacy Policy from time to time. We will notify you of material changes via email and/or a prominent notice on the platform at least 30 days before changes take effect. Continued use of AgRoots after changes take effect constitutes acceptance of the updated policy.`,
  },
  {
    title: "Contact",
    content: `For privacy-related questions, requests, or concerns:

**AgRoots, Inc.**
privacy@agrooots.com

We will respond to all privacy requests within 30 days.`,
  },
];

export default function PrivacyPage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2", display: "flex", flexDirection: "column" }}>
      <Header />

      <div style={{ background: "linear-gradient(135deg, #2C1A0E 0%, #3A6B35 100%)", padding: "56px 24px" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <h1
            style={{
              fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
              fontSize: "clamp(26px, 4vw, 40px)",
              fontWeight: 700,
              color: "white",
              marginBottom: "10px",
            }}
          >
            Privacy Policy
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>Last updated: April 1, 2026</p>
        </div>
      </div>

      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "56px 24px", flex: 1 }}>
        <p style={{ fontSize: "15px", color: "#5C3D1E", lineHeight: "1.8", marginBottom: "48px", padding: "20px 24px", backgroundColor: "#F0EBE3", borderRadius: "10px", borderLeft: "4px solid #D48C2B" }}>
          AgRoots is built on trust. We do not sell your data. We do not build advertising profiles. We collect only what we need to run the platform and we handle it with care.
        </p>

        {SECTIONS.map(({ title, content }) => (
          <div key={title} style={{ marginBottom: "40px" }}>
            <h2
              style={{
                fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                fontSize: "20px",
                fontWeight: 700,
                color: "#2C1A0E",
                marginBottom: "14px",
              }}
            >
              {title}
            </h2>
            <div style={{ fontSize: "14px", color: "#5C3D1E", lineHeight: "1.8" }}>
              {content.split("\n\n").map((para, i) => (
                <p key={i} style={{ margin: "0 0 12px" }}>{para}</p>
              ))}
            </div>
            <hr style={{ border: "none", borderTop: "1px solid #E8E0D6", marginTop: "32px" }} />
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}
