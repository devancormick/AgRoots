import Link from "next/link";
import { Sprout, Check } from "lucide-react";

const FARM_TYPES = [
  "Row Crops", "Livestock / Cattle", "Dairy", "Hogs / Swine",
  "Poultry", "Organic", "Vegetable & Fruit", "Specialty Crops",
  "Ranching", "Hobby Farm", "Ag Student", "Other",
];

export default function SignupPage() {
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
          maxWidth: "500px",
          boxShadow: "0 8px 32px rgba(44,26,14,0.25)",
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <Link href="/" style={{ textDecoration: "none", display: "inline-flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                backgroundColor: "#D48C2B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Sprout size={24} color="white" />
            </div>
            <span
              style={{
                fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                fontSize: "22px",
                fontWeight: 700,
                color: "#2C1A0E",
              }}
            >
              AgRoots
            </span>
          </Link>
        </div>

        <h2
          style={{
            fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
            fontSize: "22px",
            fontWeight: 700,
            color: "#2C1A0E",
            marginBottom: "6px",
            textAlign: "center",
          }}
        >
          Join the community
        </h2>
        <p style={{ fontSize: "13px", color: "#8C7B6B", textAlign: "center", marginBottom: "28px" }}>
          Free forever. No spam. Just farmers helping farmers.
        </p>

        <form style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 500, color: "#5C3D1E", marginBottom: "5px" }}>First Name</label>
              <input
                type="text"
                placeholder="Marcus"
                style={{
                  backgroundColor: "#F0EBE3",
                  border: "1px solid rgba(92,61,30,0.25)",
                  borderRadius: "8px",
                  padding: "10px 12px",
                  fontSize: "14px",
                  width: "100%",
                  outline: "none",
                  fontFamily: "inherit",
                }}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 500, color: "#5C3D1E", marginBottom: "5px" }}>Last Name</label>
              <input
                type="text"
                placeholder="Johnson"
                style={{
                  backgroundColor: "#F0EBE3",
                  border: "1px solid rgba(92,61,30,0.25)",
                  borderRadius: "8px",
                  padding: "10px 12px",
                  fontSize: "14px",
                  width: "100%",
                  outline: "none",
                  fontFamily: "inherit",
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: "12px", fontWeight: 500, color: "#5C3D1E", marginBottom: "5px" }}>Email address</label>
            <input
              type="email"
              placeholder="you@example.com"
              style={{
                backgroundColor: "#F0EBE3",
                border: "1px solid rgba(92,61,30,0.25)",
                borderRadius: "8px",
                padding: "10px 12px",
                fontSize: "14px",
                width: "100%",
                outline: "none",
                fontFamily: "inherit",
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "12px", fontWeight: 500, color: "#5C3D1E", marginBottom: "5px" }}>Username</label>
            <input
              type="text"
              placeholder="marcus_iowa"
              style={{
                backgroundColor: "#F0EBE3",
                border: "1px solid rgba(92,61,30,0.25)",
                borderRadius: "8px",
                padding: "10px 12px",
                fontSize: "14px",
                width: "100%",
                outline: "none",
                fontFamily: "inherit",
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "12px", fontWeight: 500, color: "#5C3D1E", marginBottom: "5px" }}>Password</label>
            <input
              type="password"
              placeholder="At least 8 characters"
              style={{
                backgroundColor: "#F0EBE3",
                border: "1px solid rgba(92,61,30,0.25)",
                borderRadius: "8px",
                padding: "10px 12px",
                fontSize: "14px",
                width: "100%",
                outline: "none",
                fontFamily: "inherit",
              }}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 500, color: "#5C3D1E", marginBottom: "5px" }}>State</label>
              <select
                style={{
                  backgroundColor: "#F0EBE3",
                  border: "1px solid rgba(92,61,30,0.25)",
                  borderRadius: "8px",
                  padding: "10px 12px",
                  fontSize: "14px",
                  width: "100%",
                  outline: "none",
                  fontFamily: "inherit",
                  color: "#2C1A0E",
                }}
              >
                <option>Select state...</option>
                {["Iowa", "Illinois", "Indiana", "Kansas", "Nebraska", "Texas", "California", "Minnesota", "Ohio", "Missouri"].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 500, color: "#5C3D1E", marginBottom: "5px" }}>County (optional)</label>
              <input
                type="text"
                placeholder="Story County"
                style={{
                  backgroundColor: "#F0EBE3",
                  border: "1px solid rgba(92,61,30,0.25)",
                  borderRadius: "8px",
                  padding: "10px 12px",
                  fontSize: "14px",
                  width: "100%",
                  outline: "none",
                  fontFamily: "inherit",
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: "12px", fontWeight: 500, color: "#5C3D1E", marginBottom: "8px" }}>
              What best describes your operation? (select all that apply)
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {FARM_TYPES.map((type, i) => (
                <button
                  key={type}
                  type="button"
                  style={{
                    padding: "5px 12px",
                    borderRadius: "999px",
                    border: "1.5px solid",
                    borderColor: i === 0 ? "#D48C2B" : "rgba(92,61,30,0.2)",
                    backgroundColor: i === 0 ? "#D48C2B" : "transparent",
                    color: i === 0 ? "white" : "#5C3D1E",
                    fontSize: "12px",
                    fontWeight: 500,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  {i === 0 && <Check size={11} />}
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "8px",
              alignItems: "flex-start",
              padding: "12px 14px",
              backgroundColor: "#FAF7F2",
              borderRadius: "8px",
              fontSize: "12px",
              color: "#5C3D1E",
              lineHeight: "1.5",
            }}
          >
            <input type="checkbox" defaultChecked style={{ marginTop: "2px", flexShrink: 0 }} />
            I agree to AgRoots&apos;{" "}
            <Link href="/terms" style={{ color: "#D48C2B" }}>Terms of Service</Link>{" "}
            and{" "}
            <Link href="/privacy" style={{ color: "#D48C2B" }}>Privacy Policy</Link>.
            I understand this is a farmer-first community and will respect the{" "}
            <Link href="/guidelines" style={{ color: "#D48C2B" }}>Community Guidelines</Link>.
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
            }}
          >
            Create My Account
          </Link>
        </form>

        <p style={{ textAlign: "center", fontSize: "13px", color: "#8C7B6B", marginTop: "20px" }}>
          Already a member?{" "}
          <Link href="/login" style={{ color: "#D48C2B", fontWeight: 600, textDecoration: "none" }}>
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
