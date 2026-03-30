"use client";

import { useState } from "react";
import Link from "next/link";
import { Sprout, Mail, ArrowLeft, CheckCircle } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email) setSent(true);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#FAF7F2",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      {/* Logo */}
      <Link
        href="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          textDecoration: "none",
          marginBottom: "40px",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            backgroundColor: "#D48C2B",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Sprout size={22} color="white" />
        </div>
        <span
          style={{
            fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
            fontWeight: 700,
            fontSize: "24px",
            color: "#2C1A0E",
          }}
        >
          AgRoots
        </span>
      </Link>

      <div
        style={{
          backgroundColor: "white",
          borderRadius: "16px",
          padding: "40px",
          width: "100%",
          maxWidth: "420px",
          boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
        }}
      >
        {sent ? (
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                backgroundColor: "rgba(58,107,53,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
              }}
            >
              <CheckCircle size={32} color="#3A6B35" />
            </div>
            <h1
              style={{
                fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                fontSize: "24px",
                fontWeight: 700,
                color: "#2C1A0E",
                marginBottom: "12px",
              }}
            >
              Check your email
            </h1>
            <p style={{ fontSize: "14px", color: "#8C7B6B", lineHeight: "1.6", marginBottom: "28px" }}>
              We sent a password reset link to <strong style={{ color: "#2C1A0E" }}>{email}</strong>. Check your inbox and spam folder.
            </p>
            <Link
              href="/login"
              style={{
                display: "block",
                textAlign: "center",
                backgroundColor: "#3A6B35",
                color: "white",
                fontWeight: 600,
                fontSize: "15px",
                padding: "12px",
                borderRadius: "8px",
                textDecoration: "none",
              }}
            >
              Back to sign in
            </Link>
          </div>
        ) : (
          <>
            <Link
              href="/login"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "13px",
                color: "#8C7B6B",
                textDecoration: "none",
                marginBottom: "24px",
              }}
            >
              <ArrowLeft size={14} /> Back to sign in
            </Link>

            <h1
              style={{
                fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                fontSize: "26px",
                fontWeight: 700,
                color: "#2C1A0E",
                marginBottom: "8px",
              }}
            >
              Reset your password
            </h1>
            <p style={{ fontSize: "14px", color: "#8C7B6B", marginBottom: "28px", lineHeight: "1.6" }}>
              Enter the email address on your account and we'll send you a reset link.
            </p>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <label
                  style={{ display: "block", fontSize: "13px", fontWeight: 500, color: "#5C3D1E", marginBottom: "6px" }}
                >
                  Email address
                </label>
                <div style={{ position: "relative" }}>
                  <Mail
                    size={16}
                    color="#8C7B6B"
                    style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }}
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    style={{
                      width: "100%",
                      padding: "10px 12px 10px 38px",
                      border: "1px solid #E8E0D6",
                      borderRadius: "8px",
                      fontSize: "14px",
                      color: "#2C1A0E",
                      backgroundColor: "#F0EBE3",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              </div>

              <button
                type="submit"
                style={{
                  backgroundColor: "#D48C2B",
                  color: "white",
                  fontWeight: 700,
                  fontSize: "15px",
                  padding: "12px",
                  borderRadius: "8px",
                  border: "none",
                  cursor: "pointer",
                  width: "100%",
                }}
              >
                Send reset link
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
