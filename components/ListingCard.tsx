import Link from "next/link";
import { MapPin, Eye, Star } from "lucide-react";

interface Seller {
  username: string;
  display_name: string;
  avatar_url: string;
  seller_rating?: number;
}

interface Listing {
  id: string;
  seller: Seller;
  title: string;
  price: number | null;
  price_type: string;
  price_unit?: string;
  category: string;
  condition: string;
  images: string[];
  location_state: string;
  location_county: string;
  seller_rating: number;
  created_at: string;
  views: number;
}

const CATEGORY_LABELS: Record<string, string> = {
  equipment: "Equipment",
  livestock: "Livestock",
  feed: "Feed & Hay",
  seed: "Seed",
  land: "Land",
  services: "Services",
  other: "Other",
};

const CONDITION_LABELS: Record<string, string> = {
  new: "New",
  used: "Used",
  na: "",
};

export default function ListingCard({ listing }: { listing: Listing }) {
  const priceDisplay =
    listing.price_type === "contact"
      ? "Contact for Price"
      : listing.price_type === "free"
      ? "Free"
      : listing.price !== null
      ? `$${listing.price.toLocaleString()}${listing.price_unit ? " / " + listing.price_unit : ""}`
      : "Make Offer";

  return (
    <Link
      href={`/marketplace/${listing.id}`}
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
        {/* Image */}
        <div style={{ height: "180px", position: "relative", overflow: "hidden" }}>
          {listing.images[0] ? (
            <img
              src={listing.images[0]}
              alt={listing.title}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "#F0EBE3",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#8C7B6B",
                fontSize: "13px",
              }}
            >
              No image
            </div>
          )}
          <div
            style={{
              position: "absolute",
              top: "8px",
              left: "8px",
              display: "flex",
              gap: "6px",
            }}
          >
            <span
              style={{
                backgroundColor: "rgba(44,26,14,0.8)",
                color: "white",
                fontSize: "11px",
                fontWeight: 600,
                padding: "3px 8px",
                borderRadius: "999px",
              }}
            >
              {CATEGORY_LABELS[listing.category] || listing.category}
            </span>
            {listing.condition !== "na" && (
              <span
                style={{
                  backgroundColor: "rgba(44,26,14,0.8)",
                  color: "white",
                  fontSize: "11px",
                  fontWeight: 600,
                  padding: "3px 8px",
                  borderRadius: "999px",
                }}
              >
                {CONDITION_LABELS[listing.condition]}
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "14px" }}>
          <h3
            style={{
              fontSize: "14px",
              fontWeight: 600,
              color: "#2C1A0E",
              marginBottom: "6px",
              lineHeight: "1.3",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {listing.title}
          </h3>

          <div
            style={{
              fontSize: "18px",
              fontWeight: 700,
              color: listing.price_type === "contact" ? "#8C7B6B" : "#D48C2B",
              marginBottom: "8px",
            }}
          >
            {priceDisplay}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "12px",
              color: "#8C7B6B",
              marginBottom: "10px",
            }}
          >
            <MapPin size={12} />
            {listing.location_county}, {listing.location_state}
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
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <img
                src={listing.seller.avatar_url}
                alt={listing.seller.display_name}
                style={{
                  width: "24px",
                  height: "24px",
                  borderRadius: "50%",
                  backgroundColor: "#F0EBE3",
                }}
              />
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "#5C3D1E",
                  }}
                >
                  {listing.seller.display_name.split(" ")[0]}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "2px",
                    fontSize: "10px",
                    color: "#D48C2B",
                  }}
                >
                  <Star size={10} fill="#D48C2B" />
                  {listing.seller_rating}
                </div>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "3px",
                fontSize: "11px",
                color: "#8C7B6B",
              }}
            >
              <Eye size={11} />
              {listing.views.toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
