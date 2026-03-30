import Link from "next/link";
import { Sprout } from "lucide-react";

export default function LoginPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #2C1A0E 0%, #3A6B35 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "24px",
          padding: "40px",
          width: "100%",
          maxWidth: "420px",
          boxShadow: "0 8px 32px rgba(44,26,14,0.25)",
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <Link href="/" style={{ textDecoration: "none", display: "inline-flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                backgroundColor: "#D48C2B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Sprout size={26} color="white" />
            </div>
            <span
              style={{
                fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                fontSize: "24px",
                fontWeight: 700,
                color: "#2C1A0E",
              }}
            >
              AgRoots
            </span>
          </Link>
          <p style={{ fontSize: "14px", color: "#8C7B6B", marginTop: "4px" }}>Grow Together. Grow Smarter.</p>
        </div>

        <h2
          style={{
            fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
            fontSize: "22px",
            fontWeight: 700,
            color: "#2C1A0E",
            marginBottom: "24px",
            textAlign: "center",
          }}
        >
          Welcome back
        </h2>

        <form style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 500, color: "#5C3D1E", marginBottom: "6px" }}>
              Email address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              defaultValue="marcus@johnsonfarmsio.com"
              style={{
                backgroundColor: "#F0EBE3",
                border: "1px solid rgba(92,61,30,0.25)",
                borderRadius: "8px",
                padding: "11px 14px",
                fontSize: "14px",
                width: "100%",
                color: "#2C1A0E",
                outline: "none",
                fontFamily: "inherit",
              }}
            />
          </div>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
              <label style={{ fontSize: "13px", fontWeight: 500, color: "#5C3D1E" }}>Password</label>
              <Link href="/forgot-password" style={{ fontSize: "12px", color: "#D48C2B", textDecoration: "none" }}>
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              placeholder="••••••••"
              defaultValue="password123"
              style={{
                backgroundColor: "#F0EBE3",
                border: "1px solid rgba(92,61,30,0.25)",
                borderRadius: "8px",
                padding: "11px 14px",
                fontSize: "14px",
                width: "100%",
                color: "#2C1A0E",
                outline: "none",
                fontFamily: "inherit",
              }}
            />
          </div>

          <Link
            href="/feed"
            style={{
              backgroundColor: "#D48C2B",
              color: "white",
              textAlign: "center",
              padding: "13px",
              borderRadius: "999px",
              fontSize: "15px",
              fontWeight: 700,
              textDecoration: "none",
              display: "block",
              boxShadow: "0 2px 8px rgba(212,140,43,0.3)",
              marginTop: "4px",
            }}
          >
            Log In
          </Link>
        </form>

        <div style={{ position: "relative", margin: "24px 0", textAlign: "center" }}>
          <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: "1px", backgroundColor: "#F0EBE3" }} />
          <span style={{ position: "relative", backgroundColor: "white", padding: "0 12px", fontSize: "12px", color: "#8C7B6B" }}>
            or continue with
          </span>
        </div>

        <button
          style={{
            width: "100%",
            padding: "12px",
            border: "1.5px solid rgba(92,61,30,0.2)",
            borderRadius: "999px",
            backgroundColor: "white",
            fontSize: "14px",
            fontWeight: 500,
            color: "#2C1A0E",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </button>

        <p style={{ textAlign: "center", fontSize: "13px", color: "#8C7B6B", marginTop: "24px" }}>
          Don&apos;t have an account?{" "}
          <Link href="/signup" style={{ color: "#D48C2B", fontWeight: 600, textDecoration: "none" }}>
            Join AgRoots free
          </Link>
        </p>
      </div>
    </div>
  );
}
