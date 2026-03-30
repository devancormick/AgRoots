"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ThumbsUp,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  MessageSquare,
  Lightbulb,
  HelpCircle,
  Tag,
} from "lucide-react";

type PostType = string;

interface Author {
  username: string;
  display_name: string;
  avatar_url: string;
  is_verified: boolean;
  location_state?: string;
}

interface Post {
  id: string;
  author: Author;
  type: PostType;
  title: string;
  content: string;
  tags: string[];
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  created_at: string;
  media: string[];
  liked: boolean;
  saved: boolean;
}

const TYPE_CONFIG: Record<string, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  discussion: {
    label: "Discussion",
    color: "#3A6B35",
    bg: "#E8F4F0",
    icon: <MessageSquare size={12} />,
  },
  question: {
    label: "Question",
    color: "#5C3D1E",
    bg: "#F0EBE3",
    icon: <HelpCircle size={12} />,
  },
  tip: {
    label: "Tip",
    color: "#C07B20",
    bg: "#FEF3E2",
    icon: <Lightbulb size={12} />,
  },
  event_share: {
    label: "Event",
    color: "#5C3D1E",
    bg: "#F0EBE3",
    icon: <Tag size={12} />,
  },
  listing_share: {
    label: "For Sale",
    color: "#5C3D1E",
    bg: "#F0EBE3",
    icon: <Tag size={12} />,
  },
};

export default function PostCard({ post }: { post: Post }) {
  const [liked, setLiked] = useState(post.liked);
  const [saved, setSaved] = useState(post.saved);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [saveCount, setSaveCount] = useState(post.saves);
  const [expanded, setExpanded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const typeConfig = TYPE_CONFIG[post.type as string] || TYPE_CONFIG.discussion;
  const isLong = post.content.length > 280;
  const displayContent =
    isLong && !expanded ? post.content.slice(0, 280) + "..." : post.content;

  function handleLike() {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  }

  function handleSave() {
    setSaved(!saved);
    setSaveCount(saved ? saveCount - 1 : saveCount + 1);
  }

  return (
    <article
      style={{
        backgroundColor: "white",
        borderRadius: "16px",
        boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div style={{ padding: "16px 16px 0" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <Link href={`/profile/${post.author.username}`}>
              <img
                src={post.author.avatar_url}
                alt={post.author.display_name}
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  backgroundColor: "#F0EBE3",
                  flexShrink: 0,
                }}
              />
            </Link>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Link
                  href={`/profile/${post.author.username}`}
                  style={{
                    fontWeight: 600,
                    fontSize: "14px",
                    color: "#2C1A0E",
                    textDecoration: "none",
                  }}
                >
                  {post.author.display_name}
                </Link>
                {post.author.is_verified && (
                  <span
                    style={{
                      backgroundColor: "#3A6B35",
                      color: "white",
                      fontSize: "10px",
                      fontWeight: 600,
                      padding: "1px 6px",
                      borderRadius: "4px",
                    }}
                  >
                    ✓
                  </span>
                )}
              </div>
              <div style={{ fontSize: "12px", color: "#8C7B6B" }}>
                @{post.author.username}
                {post.author.location_state
                  ? ` · ${post.author.location_state}`
                  : ""}
                {" · "}
                {post.created_at}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span
              style={{
                backgroundColor: typeConfig.bg,
                color: typeConfig.color,
                fontSize: "11px",
                fontWeight: 600,
                padding: "3px 9px",
                borderRadius: "999px",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              {typeConfig.icon}
              {typeConfig.label}
            </span>
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "4px",
                  color: "#8C7B6B",
                  borderRadius: "4px",
                }}
              >
                <MoreHorizontal size={16} />
              </button>
              {menuOpen && (
                <div
                  style={{
                    position: "absolute",
                    right: 0,
                    top: "calc(100% + 4px)",
                    backgroundColor: "white",
                    borderRadius: "8px",
                    boxShadow: "0 4px 16px rgba(44,26,14,0.14)",
                    minWidth: "160px",
                    overflow: "hidden",
                    zIndex: 10,
                  }}
                >
                  {["Report Post", "Hide Post", "Follow Author", "Copy Link"].map(
                    (item) => (
                      <button
                        key={item}
                        style={{
                          display: "block",
                          width: "100%",
                          textAlign: "left",
                          padding: "10px 14px",
                          background: "none",
                          border: "none",
                          fontSize: "13px",
                          color: "#5C3D1E",
                          cursor: "pointer",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#FAF7F2";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
                        }}
                        onClick={() => setMenuOpen(false)}
                      >
                        {item}
                      </button>
                    )
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ marginTop: "12px" }}>
          <Link
            href={`/posts/${post.id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <h3
              style={{
                fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                fontSize: "17px",
                fontWeight: 600,
                color: "#2C1A0E",
                marginBottom: "8px",
                lineHeight: "1.3",
              }}
            >
              {post.title}
            </h3>
          </Link>
          <p
            style={{
              fontSize: "14px",
              color: "#5C3D1E",
              lineHeight: "1.65",
              whiteSpace: "pre-line",
            }}
          >
            {displayContent}
          </p>
          {isLong && (
            <button
              onClick={() => setExpanded(!expanded)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#3A6B35",
                fontSize: "13px",
                fontWeight: 600,
                padding: "4px 0",
              }}
            >
              {expanded ? "Show less" : "Read more"}
            </button>
          )}
        </div>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "6px",
              marginTop: "12px",
            }}
          >
            {post.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                style={{
                  backgroundColor: "#E8F4F0",
                  color: "#3A6B35",
                  fontSize: "12px",
                  fontWeight: 500,
                  padding: "3px 10px",
                  borderRadius: "999px",
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Media */}
      {post.media.length > 0 && (
        <div
          style={{
            marginTop: "12px",
            display: "grid",
            gridTemplateColumns: post.media.length === 1 ? "1fr" : "1fr 1fr",
            gap: "2px",
          }}
        >
          {post.media.slice(0, 4).map((url, i) => (
            <img
              key={i}
              src={url}
              alt=""
              style={{
                width: "100%",
                aspectRatio: post.media.length === 1 ? "16/9" : "1",
                objectFit: "cover",
              }}
            />
          ))}
        </div>
      )}

      {/* Actions */}
      <div
        style={{
          padding: "12px 16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid #F0EBE3",
          marginTop: "12px",
        }}
      >
        <div style={{ display: "flex", gap: "4px" }}>
          <ActionBtn
            icon={<ThumbsUp size={15} fill={liked ? "#D48C2B" : "none"} />}
            label={String(likeCount)}
            active={liked}
            onClick={handleLike}
          />
          <ActionBtn
            icon={<MessageCircle size={15} />}
            label={String(post.comments)}
            onClick={() => {}}
          />
          <ActionBtn
            icon={<Share2 size={15} />}
            label={String(post.shares)}
            onClick={() => {}}
          />
        </div>
        <ActionBtn
          icon={<Bookmark size={15} fill={saved ? "#D48C2B" : "none"} />}
          label={String(saveCount)}
          active={saved}
          onClick={handleSave}
        />
      </div>
    </article>
  );
}

function ActionBtn({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "5px",
        padding: "6px 10px",
        borderRadius: "8px",
        border: "none",
        background: "none",
        cursor: "pointer",
        fontSize: "13px",
        fontWeight: 500,
        color: active ? "#D48C2B" : "#8C7B6B",
        transition: "all 150ms",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#FAF7F2";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
      }}
    >
      {icon}
      {label}
    </button>
  );
}
