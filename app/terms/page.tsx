import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const SECTIONS = [
  { title: "Acceptance of Terms", content: `By accessing or using AgRoots, you agree to these Terms of Service and our Privacy Policy. If you do not agree, do not use the platform.\n\nYou must be at least 13 years old to use AgRoots. If you are under 18, you represent that your parent or guardian has reviewed and agrees to these Terms on your behalf.` },
  { title: "Your Account", content: `You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account. You agree to:\n\n• Provide accurate and truthful profile information\n• Notify us immediately if you believe your account has been compromised\n• Not share your credentials or allow others to access your account\n• Use only one personal account\n\nWe reserve the right to suspend or terminate accounts that violate these Terms.` },
  { title: "Acceptable Use", content: `You agree not to:\n\n• Post content that is false, defamatory, harassing, abusive, or discriminatory\n• Impersonate any person or entity\n• Spam, phish, or engage in unsolicited commercial messaging\n• Post content that infringes any intellectual property rights\n• Use the platform to facilitate illegal transactions\n• Attempt to access any part of the platform without authorization\n• Scrape, crawl, or use automated tools to extract data without permission\n• Post adult content, graphic violence, or content involving minors\n• Advertise competing agricultural community platforms\n\nContent posted on AgRoots is for community benefit. Commercial use of the platform (advertising, mass recruiting, or lead generation) without express permission is prohibited.` },
  { title: "Content Ownership", content: `You retain ownership of all content you post on AgRoots. By posting content, you grant AgRoots a non-exclusive, royalty-free, worldwide license to display, distribute, and promote your content on the platform.\n\nYou represent that you have all rights necessary to grant this license, and that your content does not infringe any third-party rights.` },
  { title: "Marketplace Terms", content: `AgRoots provides a marketplace for agricultural transactions between members. We are not a party to any transaction and make no representations about the accuracy of listings or the quality of goods and services.\n\nYou are solely responsible for:\n• The accuracy of your listings\n• Completing transactions as agreed with buyers/sellers\n• Complying with all applicable laws regarding the sale of livestock, equipment, and other items\n\nReporting fraudulent listings: listings@agrooots.com` },
  { title: "Intellectual Property", content: `The AgRoots platform, including its design, features, and underlying technology, is owned by AgRoots, Inc. and protected by copyright, trademark, and other laws.\n\nYou may not copy, modify, distribute, or create derivative works of any part of the platform without express written permission.` },
  { title: "Disclaimers", content: `AgRoots is provided "as is" without warranties of any kind. We do not warrant that:\n\n• The platform will be uninterrupted or error-free\n• Information on the platform is accurate, complete, or current\n• The platform is free of viruses or harmful components\n\nAgronomic, veterinary, and business information shared by community members is for informational purposes only and does not constitute professional advice. Always consult a qualified professional for critical decisions affecting your operation.` },
  { title: "Limitation of Liability", content: `To the maximum extent permitted by law, AgRoots shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the platform or any transactions conducted through it.\n\nOur total liability to you for any claim shall not exceed the amount you paid us in the 12 months preceding the claim.` },
  { title: "Termination", content: `We may suspend or terminate your account at any time for violations of these Terms or for any other reason at our discretion, with or without notice.\n\nYou may terminate your account at any time via Settings → Account → Delete account. Upon termination, these Terms continue to apply to any content you have posted that remains on the platform.` },
  { title: "Governing Law", content: `These Terms are governed by the laws of the State of Iowa, without regard to conflict of law principles. Any disputes shall be resolved in the courts of Story County, Iowa, or through binding arbitration as described below.` },
  { title: "Changes to Terms", content: `We may update these Terms from time to time. We will provide 30 days notice of material changes via email and/or a notice on the platform. Continued use after changes take effect constitutes acceptance.` },
  { title: "Contact", content: `Questions about these Terms:\n\nAgRoots, Inc.\nlegal@agrooots.com` },
];

export default function TermsPage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2", display: "flex", flexDirection: "column" }}>
      <Header />

      <div style={{ background: "linear-gradient(135deg, #2C1A0E 0%, #3A6B35 100%)", padding: "56px 24px" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <h1 style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "clamp(26px, 4vw, 40px)", fontWeight: 700, color: "white", marginBottom: "10px" }}>
            Terms of Service
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>Last updated: April 1, 2026</p>
        </div>
      </div>

      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "56px 24px", flex: 1 }}>
        {SECTIONS.map(({ title, content }) => (
          <div key={title} style={{ marginBottom: "40px" }}>
            <h2 style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "20px", fontWeight: 700, color: "#2C1A0E", marginBottom: "14px" }}>{title}</h2>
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
