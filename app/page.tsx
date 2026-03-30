import Link from "next/link";
import { Users, MessageSquare, ShoppingBag, ChevronRight, Sprout, Star, ArrowRight } from "lucide-react";
import Footer from "@/components/layout/Footer";
import {
  MOCK_STATS,
  MOCK_TESTIMONIALS,
  MOCK_GROUPS,
  MOCK_POSTS,
} from "@/lib/mock-data";

export default function LandingPage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2" }}>
      {/* Nav */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: "0 24px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "rgba(44,26,14,0.97)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "50%",
              backgroundColor: "#D48C2B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Sprout size={18} color="white" />
          </div>
          <span
            style={{
              fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
              fontWeight: 700,
              fontSize: "22px",
              color: "#FAF7F2",
            }}
          >
            AgRoots
          </span>
        </div>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <Link
            href="/login"
            style={{ color: "rgba(250,247,242,0.8)", fontSize: "14px", fontWeight: 500, textDecoration: "none" }}
          >
            Log In
          </Link>
          <Link
            href="/signup"
            style={{
              backgroundColor: "#D48C2B",
              color: "white",
              fontSize: "14px",
              fontWeight: 600,
              padding: "8px 20px",
              borderRadius: "999px",
              textDecoration: "none",
            }}
          >
            Join Free
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          paddingTop: "64px",
          backgroundColor: "#1a0f07",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=60)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.2,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(44,26,14,0.9) 0%, rgba(44,26,14,0.75) 50%, rgba(58,107,53,0.5) 100%)",
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            textAlign: "center",
            maxWidth: "820px",
            padding: "0 24px",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "rgba(212,140,43,0.15)",
              border: "1px solid rgba(212,140,43,0.35)",
              borderRadius: "999px",
              padding: "6px 18px",
              marginBottom: "32px",
            }}
          >
            <span style={{ fontSize: "13px", color: "#D48C2B", fontWeight: 500 }}>
              🌾 Now serving {MOCK_STATS.members.toLocaleString()} farmers across all 50 states
            </span>
          </div>

          <h1
            style={{
              fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
              fontSize: "clamp(36px, 6vw, 66px)",
              fontWeight: 700,
              color: "#FAF7F2",
              lineHeight: "1.1",
              marginBottom: "24px",
            }}
          >
            The community built for <span style={{ color: "#D48C2B" }}>everyone</span>{" "}
            who works the land.
          </h1>
          <p
            style={{
              fontSize: "18px",
              color: "rgba(250,247,242,0.75)",
              lineHeight: "1.7",
              maxWidth: "560px",
              margin: "0 auto 40px",
            }}
          >
            Ask questions, share knowledge, sell equipment, find events, and connect
            with farmers and ranchers who get it — because they live it too.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              href="/signup"
              style={{
                backgroundColor: "#D48C2B",
                color: "white",
                fontSize: "16px",
                fontWeight: 600,
                padding: "14px 32px",
                borderRadius: "999px",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              Join Free <ArrowRight size={16} />
            </Link>
            <Link
              href="/feed"
              style={{
                backgroundColor: "rgba(250,247,242,0.1)",
                color: "#FAF7F2",
                fontSize: "16px",
                fontWeight: 600,
                padding: "14px 32px",
                borderRadius: "999px",
                textDecoration: "none",
                border: "1px solid rgba(250,247,242,0.25)",
              }}
            >
              Explore the Community
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{ backgroundColor: "#D48C2B", padding: "20px 24px" }}>
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "16px",
            textAlign: "center",
          }}
        >
          {[
            { label: "Members", value: MOCK_STATS.members.toLocaleString() },
            { label: "Active Groups", value: MOCK_STATS.groups.toLocaleString() },
            { label: "States Represented", value: String(MOCK_STATS.states) },
            { label: "Posts This Week", value: MOCK_STATS.posts_this_week.toLocaleString() },
          ].map(({ label, value }) => (
            <div key={label}>
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 700,
                  color: "white",
                  fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                }}
              >
                {value}
              </div>
              <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.85)" }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Highlights */}
      <section style={{ padding: "96px 24px", backgroundColor: "#FAF7F2" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <h2
              style={{
                fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                fontSize: "clamp(28px, 4vw, 42px)",
                fontWeight: 700,
                color: "#2C1A0E",
                marginBottom: "16px",
              }}
            >
              Everything your operation needs
            </h2>
            <p style={{ fontSize: "16px", color: "#8C7B6B", maxWidth: "500px", margin: "0 auto", lineHeight: "1.6" }}>
              From planting season questions to equipment sales — AgRoots brings the whole agricultural world to one place.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
            {[
              {
                icon: <MessageSquare size={28} color="#3A6B35" />,
                title: "Real Discussions",
                desc: "Ask the questions you actually need answered. Get advice from farmers who've been there — in your crop, your climate, your conditions.",
                bg: "#E8F4F0",
              },
              {
                icon: <ShoppingBag size={28} color="#D48C2B" />,
                title: "Ag Marketplace",
                desc: "Buy, sell, and trade equipment, livestock, seed, land, and services. Grower-to-grower, no middleman, no listing fees.",
                bg: "#FEF3E2",
              },
              {
                icon: <Users size={28} color="#5C3D1E" />,
                title: "Focused Groups",
                desc: "1,200+ groups organized by commodity, region, and interest. Find your people — whether you're raising Angus or growing artichokes.",
                bg: "#F0EBE3",
              },
            ].map(({ icon, title, desc, bg }) => (
              <div
                key={title}
                style={{
                  backgroundColor: "white",
                  borderRadius: "20px",
                  padding: "32px",
                  boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "16px",
                    backgroundColor: bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "20px",
                  }}
                >
                  {icon}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                    fontSize: "20px",
                    fontWeight: 700,
                    color: "#2C1A0E",
                    marginBottom: "10px",
                  }}
                >
                  {title}
                </h3>
                <p style={{ fontSize: "14px", color: "#8C7B6B", lineHeight: "1.65" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Showcase */}
      <section style={{ padding: "80px 24px", backgroundColor: "#F0EBE3" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "40px",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                  fontSize: "clamp(24px, 3vw, 36px)",
                  fontWeight: 700,
                  color: "#2C1A0E",
                  marginBottom: "8px",
                }}
              >
                What your neighbors are talking about
              </h2>
              <p style={{ fontSize: "15px", color: "#8C7B6B" }}>Real conversations happening right now</p>
            </div>
            <Link
              href="/signup"
              style={{ color: "#D48C2B", fontWeight: 600, fontSize: "14px", textDecoration: "none", display: "flex", alignItems: "center", gap: "4px" }}
            >
              Join to participate <ChevronRight size={16} />
            </Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
            {MOCK_POSTS.slice(0, 3).map((post) => (
              <div
                key={post.id}
                style={{
                  backgroundColor: "white",
                  borderRadius: "16px",
                  padding: "20px",
                  boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
                }}
              >
                <div style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
                  <img
                    src={post.author.avatar_url}
                    alt={post.author.display_name}
                    style={{ width: "36px", height: "36px", borderRadius: "50%", flexShrink: 0 }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "13px", color: "#2C1A0E" }}>{post.author.display_name}</div>
                    <div style={{ fontSize: "11px", color: "#8C7B6B" }}>{post.author.location_state} · {post.created_at}</div>
                  </div>
                </div>
                <h4
                  style={{
                    fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#2C1A0E",
                    marginBottom: "8px",
                    lineHeight: "1.3",
                  }}
                >
                  {post.title}
                </h4>
                <p
                  style={{
                    fontSize: "13px",
                    color: "#5C3D1E",
                    lineHeight: "1.5",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {post.content}
                </p>
                <div style={{ marginTop: "12px", display: "flex", gap: "12px", fontSize: "12px", color: "#8C7B6B" }}>
                  <span>👍 {post.likes}</span>
                  <span>💬 {post.comments}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Groups Preview */}
      <section style={{ padding: "80px 24px", backgroundColor: "#FAF7F2" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
              fontSize: "clamp(24px, 3vw, 36px)",
              fontWeight: 700,
              color: "#2C1A0E",
              marginBottom: "8px",
              textAlign: "center",
            }}
          >
            Find your community
          </h2>
          <p style={{ fontSize: "15px", color: "#8C7B6B", textAlign: "center", marginBottom: "40px" }}>
            {MOCK_STATS.groups.toLocaleString()} groups across every commodity, region, and ag interest
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
            {MOCK_GROUPS.slice(0, 6).map((group) => (
              <Link key={group.id} href="/signup" style={{ textDecoration: "none" }}>
                <div
                  style={{
                    backgroundColor: "white",
                    borderRadius: "12px",
                    overflow: "hidden",
                    boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
                  }}
                >
                  <img src={group.cover_url} alt={group.name} style={{ width: "100%", height: "90px", objectFit: "cover" }} />
                  <div style={{ padding: "12px" }}>
                    <div style={{ fontSize: "13px", fontWeight: 600, color: "#2C1A0E", marginBottom: "4px", lineHeight: "1.3" }}>{group.name}</div>
                    <div style={{ fontSize: "11px", color: "#8C7B6B", display: "flex", alignItems: "center", gap: "4px" }}>
                      <Users size={11} />{group.member_count.toLocaleString()}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "32px" }}>
            <Link
              href="/groups"
              style={{ color: "#3A6B35", fontWeight: 600, fontSize: "15px", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "6px" }}
            >
              Browse all groups <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        style={{
          padding: "80px 24px",
          background: "linear-gradient(135deg, #2C1A0E 0%, #3A2010 50%, #1a3018 100%)",
        }}
      >
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
              fontSize: "clamp(24px, 3vw, 36px)",
              fontWeight: 700,
              color: "#FAF7F2",
              marginBottom: "48px",
              textAlign: "center",
            }}
          >
            Farmers who get it, for farmers who need it
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
            {MOCK_TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                style={{
                  backgroundColor: "rgba(250,247,242,0.08)",
                  borderRadius: "16px",
                  padding: "28px",
                  border: "1px solid rgba(212,140,43,0.2)",
                }}
              >
                <div style={{ display: "flex", gap: "4px", marginBottom: "16px" }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="#D48C2B" color="#D48C2B" />
                  ))}
                </div>
                <p style={{ fontSize: "14px", color: "rgba(250,247,242,0.85)", lineHeight: "1.7", marginBottom: "20px", fontStyle: "italic" }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <img src={t.avatar} alt={t.name} style={{ width: "40px", height: "40px", borderRadius: "50%" }} />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "14px", color: "#FAF7F2" }}>{t.name}</div>
                    <div style={{ fontSize: "12px", color: "rgba(250,247,242,0.6)" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section style={{ padding: "96px 24px", backgroundColor: "#3A6B35", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              backgroundColor: "rgba(255,255,255,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 24px",
            }}
          >
            <Sprout size={32} color="white" />
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 700,
              color: "white",
              marginBottom: "16px",
              lineHeight: "1.2",
            }}
          >
            Ready to grow with your community?
          </h2>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.8)", marginBottom: "40px", lineHeight: "1.6" }}>
            Join {MOCK_STATS.members.toLocaleString()} farmers and ranchers on AgRoots. It&apos;s free to join, free to post, and free to connect.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              href="/signup"
              style={{
                backgroundColor: "#D48C2B",
                color: "white",
                fontSize: "16px",
                fontWeight: 600,
                padding: "14px 36px",
                borderRadius: "999px",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              Get Started — It&apos;s Free <ArrowRight size={16} />
            </Link>
            <Link
              href="/login"
              style={{
                backgroundColor: "rgba(255,255,255,0.15)",
                color: "white",
                fontSize: "16px",
                fontWeight: 600,
                padding: "14px 36px",
                borderRadius: "999px",
                textDecoration: "none",
                border: "1px solid rgba(255,255,255,0.3)",
              }}
            >
              Log In
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
