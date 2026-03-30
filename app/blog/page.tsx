import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { Clock } from "lucide-react";

const POSTS = [
  {
    slug: "building-agroots",
    title: "Why We Built AgRoots",
    excerpt: "Farmers deserve a dedicated platform — not hand-me-down social networks designed for a completely different audience. Here's the story of why we started.",
    author: "Marcus Johnson",
    role: "Co-Founder & CEO",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus&backgroundColor=b6e3f4",
    category: "Company",
    date: "April 10, 2026",
    read_time: 6,
    cover: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=75",
  },
  {
    slug: "community-first-design",
    title: "Designing for Farmers: What We Got Wrong and Right",
    excerpt: "Building a platform for agricultural communities is not the same as building for any other niche. Six months of user research shaped every decision.",
    author: "Roberto Gutierrez",
    role: "Head of Product",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Roberto&backgroundColor=c0aede",
    category: "Product",
    date: "March 28, 2026",
    read_time: 9,
    cover: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=75",
  },
  {
    slug: "marketplace-launch",
    title: "Introducing the AgRoots Marketplace",
    excerpt: "Equipment, livestock, seed, land, and services — all in one place, with sellers who know agriculture because they live it.",
    author: "Sarah Chen",
    role: "Co-Founder & COO",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah&backgroundColor=ffdfbf",
    category: "Product",
    date: "March 15, 2026",
    read_time: 5,
    cover: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=75",
  },
  {
    slug: "50k-members",
    title: "50,000 Farmers and Ranchers Strong",
    excerpt: "It took 11 months to reach our first 50,000 members. Here's what we learned about what brings agricultural communities together online.",
    author: "Marcus Johnson",
    role: "Co-Founder & CEO",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus&backgroundColor=b6e3f4",
    category: "Community",
    date: "February 22, 2026",
    read_time: 7,
    cover: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=75",
  },
];

export default function BlogPage() {
  const [featured, ...rest] = POSTS;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2", display: "flex", flexDirection: "column" }}>
      <Header />

      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg, #2C1A0E 0%, #3A6B35 100%)", padding: "56px 24px", textAlign: "center" }}>
        <h1
          style={{
            fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 700,
            color: "white",
            marginBottom: "12px",
          }}
        >
          The AgRoots Blog
        </h1>
        <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.8)" }}>Stories, updates, and thinking from the team.</p>
      </div>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "48px 24px", flex: 1 }}>
        {/* Featured */}
        <div style={{ marginBottom: "48px" }}>
          <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", color: "#D48C2B", marginBottom: "16px" }}>Featured</p>
          <Link href={`/blog/${featured.slug}`} style={{ textDecoration: "none" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
                backgroundColor: "white",
              }}
            >
              <img src={featured.cover} alt={featured.title} style={{ width: "100%", height: "300px", objectFit: "cover" }} />
              <div style={{ padding: "36px" }}>
                <span style={{ backgroundColor: "#E8F4F0", color: "#3A6B35", fontSize: "12px", fontWeight: 600, padding: "3px 10px", borderRadius: "999px", display: "inline-block", marginBottom: "14px" }}>{featured.category}</span>
                <h2 style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "24px", fontWeight: 700, color: "#2C1A0E", marginBottom: "12px", lineHeight: "1.3" }}>{featured.title}</h2>
                <p style={{ fontSize: "14px", color: "#8C7B6B", lineHeight: "1.7", marginBottom: "20px" }}>{featured.excerpt}</p>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <img src={featured.avatar} alt={featured.author} style={{ width: "32px", height: "32px", borderRadius: "50%" }} />
                  <div>
                    <p style={{ fontSize: "13px", fontWeight: 600, color: "#2C1A0E", margin: 0 }}>{featured.author}</p>
                    <p style={{ fontSize: "12px", color: "#8C7B6B", margin: 0 }}>{featured.date} · <Clock size={11} style={{ display: "inline" }} /> {featured.read_time} min</p>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px" }}>
          {rest.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} style={{ textDecoration: "none" }}>
              <div style={{ backgroundColor: "white", borderRadius: "12px", overflow: "hidden", boxShadow: "0 1px 4px rgba(44,26,14,0.08)", height: "100%", display: "flex", flexDirection: "column" }}>
                <img src={post.cover} alt={post.title} style={{ width: "100%", height: "180px", objectFit: "cover" }} />
                <div style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column" }}>
                  <span style={{ backgroundColor: "#E8F4F0", color: "#3A6B35", fontSize: "11px", fontWeight: 600, padding: "3px 10px", borderRadius: "999px", display: "inline-block", marginBottom: "10px", alignSelf: "flex-start" }}>{post.category}</span>
                  <h3 style={{ fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)", fontSize: "18px", fontWeight: 700, color: "#2C1A0E", marginBottom: "10px", lineHeight: "1.3", flex: 1 }}>{post.title}</h3>
                  <p style={{ fontSize: "13px", color: "#8C7B6B", lineHeight: "1.6", marginBottom: "16px" }}>{post.excerpt}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <img src={post.avatar} alt={post.author} style={{ width: "26px", height: "26px", borderRadius: "50%" }} />
                    <span style={{ fontSize: "12px", color: "#5C3D1E", fontWeight: 500 }}>{post.author}</span>
                    <span style={{ fontSize: "12px", color: "#8C7B6B", marginLeft: "auto" }}>{post.read_time} min</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
