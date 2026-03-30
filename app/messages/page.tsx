"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import { MOCK_MESSAGES, MOCK_USERS, CURRENT_USER } from "@/lib/mock-data";
import { Search, Send, Paperclip, MoreVertical } from "lucide-react";

const CONVERSATION_MESSAGES = [
  { id: "m1", sender_id: "u2", content: "Hey Marcus! Did you end up applying a fungicide for tar spot?", created_at: "2:14 PM" },
  { id: "m2", sender_id: "u1", content: "Yeah, went with Miravis Neo at VT. Still seeing some pressure on the early-planted ground though.", created_at: "2:18 PM" },
  { id: "m3", sender_id: "u2", content: "We had good luck with Trivapro last year. What rates are you running?", created_at: "2:19 PM" },
  { id: "m4", sender_id: "u1", content: "Full label rate — 13.7 oz/ac. Some of my neighbors went cheaper with a generic and are regretting it now.", created_at: "2:22 PM" },
  { id: "m5", sender_id: "u2", content: "That's what I've heard. The generic SDHI products just don't have the same longevity. Thanks for the info on the fungicide program! I'll give that a try on my south field.", created_at: "2:31 PM" },
];

export default function MessagesPage() {
  const [activeConversation, setActiveConversation] = useState(MOCK_MESSAGES[0]);
  const [newMessage, setNewMessage] = useState("");

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F2" }}>
      <Header />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "24px 16px" }}>
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "20px",
            boxShadow: "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
            overflow: "hidden",
            display: "grid",
            gridTemplateColumns: "340px 1fr",
            height: "calc(100vh - 140px)",
            minHeight: "600px",
          }}
        >
          {/* Sidebar */}
          <div
            style={{
              borderRight: "1px solid #F0EBE3",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Search */}
            <div style={{ padding: "16px", borderBottom: "1px solid #F0EBE3" }}>
              <h2
                style={{
                  fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#2C1A0E",
                  marginBottom: "12px",
                }}
              >
                Messages
              </h2>
              <div
                style={{
                  backgroundColor: "#F0EBE3",
                  borderRadius: "10px",
                  padding: "9px 14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <Search size={15} color="#8C7B6B" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  style={{
                    background: "none",
                    border: "none",
                    outline: "none",
                    fontSize: "14px",
                    color: "#2C1A0E",
                    width: "100%",
                    fontFamily: "inherit",
                  }}
                />
              </div>
            </div>

            {/* Conversations */}
            <div style={{ flex: 1, overflowY: "auto" }}>
              {MOCK_MESSAGES.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setActiveConversation(conv)}
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "center",
                    padding: "14px 16px",
                    width: "100%",
                    textAlign: "left",
                    border: "none",
                    borderBottom: "1px solid #F0EBE3",
                    backgroundColor: activeConversation.id === conv.id ? "#FAF7F2" : "transparent",
                    cursor: "pointer",
                    transition: "background 150ms",
                  }}
                >
                  <div style={{ position: "relative", flexShrink: 0 }}>
                    <img
                      src={conv.participant.avatar_url}
                      alt={conv.participant.display_name}
                      style={{ width: "44px", height: "44px", borderRadius: "50%" }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        bottom: "1px",
                        right: "1px",
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        backgroundColor: "#3A6B35",
                        border: "2px solid white",
                      }}
                    />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "14px", fontWeight: 600, color: "#2C1A0E" }}>
                        {conv.participant.display_name}
                      </span>
                      <span style={{ fontSize: "11px", color: "#8C7B6B" }}>{conv.last_message_at}</span>
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        color: conv.unread > 0 ? "#2C1A0E" : "#8C7B6B",
                        fontWeight: conv.unread > 0 ? 500 : 400,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        marginTop: "2px",
                      }}
                    >
                      {conv.last_message}
                    </div>
                  </div>
                  {conv.unread > 0 && (
                    <div
                      style={{
                        backgroundColor: "#D48C2B",
                        color: "white",
                        borderRadius: "50%",
                        width: "20px",
                        height: "20px",
                        fontSize: "11px",
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {conv.unread}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Panel */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {/* Chat Header */}
            <div
              style={{
                padding: "16px 20px",
                borderBottom: "1px solid #F0EBE3",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <img
                  src={activeConversation.participant.avatar_url}
                  alt={activeConversation.participant.display_name}
                  style={{ width: "40px", height: "40px", borderRadius: "50%" }}
                />
                <div>
                  <div style={{ fontWeight: 700, fontSize: "15px", color: "#2C1A0E" }}>
                    {activeConversation.participant.display_name}
                  </div>
                  <div style={{ fontSize: "12px", color: "#3A6B35" }}>Online</div>
                </div>
              </div>
              <button
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#8C7B6B",
                  padding: "8px",
                  borderRadius: "8px",
                }}
              >
                <MoreVertical size={18} />
              </button>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: "auto", padding: "20px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {CONVERSATION_MESSAGES.map((msg) => {
                const isMine = msg.sender_id === "u1";
                const sender = MOCK_USERS.find((u) => u.id === msg.sender_id) || MOCK_USERS[0];

                return (
                  <div
                    key={msg.id}
                    style={{
                      display: "flex",
                      gap: "8px",
                      alignItems: "flex-end",
                      flexDirection: isMine ? "row-reverse" : "row",
                    }}
                  >
                    {!isMine && (
                      <img
                        src={sender.avatar_url}
                        alt={sender.display_name}
                        style={{ width: "28px", height: "28px", borderRadius: "50%", flexShrink: 0 }}
                      />
                    )}
                    <div
                      style={{
                        maxWidth: "65%",
                        backgroundColor: isMine ? "#D48C2B" : "#F0EBE3",
                        color: isMine ? "white" : "#2C1A0E",
                        borderRadius: isMine ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                        padding: "10px 14px",
                        fontSize: "14px",
                        lineHeight: "1.5",
                      }}
                    >
                      {msg.content}
                    </div>
                    <span style={{ fontSize: "11px", color: "#8C7B6B", flexShrink: 0 }}>{msg.created_at}</span>
                  </div>
                );
              })}
            </div>

            {/* Input */}
            <div
              style={{
                padding: "16px 20px",
                borderTop: "1px solid #F0EBE3",
                display: "flex",
                gap: "10px",
                alignItems: "center",
              }}
            >
              <button
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#8C7B6B",
                  padding: "8px",
                  flexShrink: 0,
                }}
              >
                <Paperclip size={18} />
              </button>
              <input
                type="text"
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                style={{
                  flex: 1,
                  backgroundColor: "#F0EBE3",
                  border: "none",
                  borderRadius: "24px",
                  padding: "10px 16px",
                  fontSize: "14px",
                  color: "#2C1A0E",
                  outline: "none",
                  fontFamily: "inherit",
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") setNewMessage("");
                }}
              />
              <button
                style={{
                  backgroundColor: newMessage.trim() ? "#D48C2B" : "#F0EBE3",
                  border: "none",
                  borderRadius: "50%",
                  width: "40px",
                  height: "40px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  flexShrink: 0,
                  transition: "background 150ms",
                }}
                onClick={() => setNewMessage("")}
              >
                <Send size={16} color={newMessage.trim() ? "white" : "#8C7B6B"} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
