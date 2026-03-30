import Link from "next/link";
import { MapPin, Video, Blend, Calendar, Users, DollarSign } from "lucide-react";

interface Event {
  id: string;
  host: { display_name: string; avatar_url: string };
  title: string;
  description: string;
  cover_url: string;
  event_type: string;
  location_name: string;
  starts_at: string;
  ends_at: string;
  rsvp_count: number;
  price: number;
}

const EVENT_TYPE_CONFIG = {
  in_person: { label: "In-Person", icon: MapPin, color: "#3A6B35", bg: "#E8F4F0" },
  virtual: { label: "Virtual", icon: Video, color: "#4B4ACF", bg: "#EEF2FF" },
  hybrid: { label: "Hybrid", icon: Blend, color: "#C07B20", bg: "#FEF3E2" },
};

export default function EventCard({ event }: { event: Event }) {
  const typeConfig = EVENT_TYPE_CONFIG[event.event_type as keyof typeof EVENT_TYPE_CONFIG] || EVENT_TYPE_CONFIG.in_person;
  const TypeIcon = typeConfig.icon;

  return (
    <Link
      href={`/events/${event.id}`}
      style={{ textDecoration: "none", display: "block" }}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "16px",
          boxShadow:
            "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)",
          overflow: "hidden",
          transition: "all 200ms ease",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            "0 4px 20px rgba(44,26,14,0.12)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            "0 1px 4px rgba(44,26,14,0.08), 0 4px 16px rgba(44,26,14,0.06)";
        }}
      >
        {/* Cover */}
        <div style={{ height: "150px", position: "relative", overflow: "hidden" }}>
          <img
            src={event.cover_url}
            alt={event.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(44,26,14,0.7) 0%, transparent 50%)",
            }}
          />
          <span
            style={{
              position: "absolute",
              top: "10px",
              left: "10px",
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
            <TypeIcon size={11} />
            {typeConfig.label}
          </span>
          {event.price === 0 && (
            <span
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                backgroundColor: "#3A6B35",
                color: "white",
                fontSize: "11px",
                fontWeight: 700,
                padding: "3px 9px",
                borderRadius: "999px",
              }}
            >
              FREE
            </span>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: "14px" }}>
          <h3
            style={{
              fontFamily:
                "var(--font-display, 'Playfair Display', Georgia, serif)",
              fontSize: "15px",
              fontWeight: 700,
              color: "#2C1A0E",
              marginBottom: "8px",
              lineHeight: "1.3",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {event.title}
          </h3>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "5px",
              fontSize: "12px",
              color: "#5C3D1E",
              marginBottom: "12px",
            }}
          >
            <span
              style={{ display: "flex", alignItems: "center", gap: "5px" }}
            >
              <Calendar size={12} color="#D48C2B" />
              {event.starts_at}
            </span>
            <span
              style={{ display: "flex", alignItems: "center", gap: "5px" }}
            >
              <MapPin size={12} color="#D48C2B" />
              {event.location_name}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingTop: "10px",
              borderTop: "1px solid #F0EBE3",
            }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                fontSize: "12px",
                color: "#8C7B6B",
              }}
            >
              <Users size={13} />
              {event.rsvp_count.toLocaleString()} attending
            </span>
            {event.price > 0 && (
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "3px",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#D48C2B",
                }}
              >
                <DollarSign size={13} />${event.price}
              </span>
            )}
            <span
              style={{
                backgroundColor: "#D48C2B",
                color: "white",
                fontSize: "11px",
                fontWeight: 600,
                padding: "5px 12px",
                borderRadius: "999px",
              }}
            >
              RSVP
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
