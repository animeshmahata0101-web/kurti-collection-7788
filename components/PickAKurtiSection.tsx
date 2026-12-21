"use client";

import React, { useState } from "react";
import { Heart, Plus } from "lucide-react";
import { KURTIS, KurtiItem } from "@/data/catalog";
import { asset, formatINR } from "@/lib/base";
import { useStore } from "@/context/StoreContext";

function TiltKurtiCard({
  item,
  index,
  total,
}: {
  item: KurtiItem;
  index: number;
  total: number;
}) {
  const { addToBag, toggleWishlist, isWishlisted } = useStore();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, pressed: false });

  const mid = (total - 1) / 2;
  const dist = index - mid;
  const baseRotate = dist * 3.2;
  const arcY = Math.pow(dist, 2) * 8;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt((prev) => ({
      ...prev,
      rx: -py * 14,
      ry: px * 16,
    }));
  };

  const reset = () => setTilt({ rx: 0, ry: 0, pressed: false });
  const wished = isWishlisted(item.id);

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onMouseDown={() => setTilt((p) => ({ ...p, pressed: true }))}
      onMouseUp={() => setTilt((p) => ({ ...p, pressed: false }))}
      style={{
        flexShrink: 0,
        width: "clamp(215px, 19vw, 250px)",
        height: "clamp(320px, 29vw, 370px)",
        borderRadius: 20,
        background: item.cardColor,
        position: "relative",
        overflow: "hidden",
        padding: 14,
        transform: `translateY(${arcY}px) rotate(${baseRotate}deg) perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.pressed ? 0.96 : 1})`,
        transition: "transform 0.22s var(--ease), box-shadow 0.25s ease",
        boxShadow: "0 24px 44px rgba(20, 8, 12, 0.22)",
        border: "1px dashed rgba(255,255,255,0.28)",
        userSelect: "none",
      }}
    >
      {/* Huge Condensed Title Behind Model */}
      <div
        className="font-condensed"
        style={{
          position: "relative",
          zIndex: 1,
          fontSize: 42,
          lineHeight: 0.88,
          letterSpacing: "0.01em",
          color: item.titleColor || "#FFFFFF",
          whiteSpace: "pre-line",
          textTransform: "uppercase",
          paddingTop: 4,
          pointerEvents: "none",
        }}
      >
        {item.shortTitle}
      </div>

      {/* Model Photo in Foreground */}
      <div
        style={{
          position: "absolute",
          left: "11%",
          right: "11%",
          top: "18%",
          bottom: 0,
          zIndex: 2,
          borderRadius: "14px 14px 0 0",
          overflow: "hidden",
          boxShadow: "0 -8px 30px rgba(0,0,0,0.28)",
        }}
      >
        <img
          src={asset(item.frontImg)}
          alt={item.name}
          draggable={false}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 18%",
          }}
        />
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, transparent 58%, rgba(0,0,0,0.52) 100%)",
          }}
        />
      </div>

      {/* Top Right Heart */}
      <button
        aria-label={`Save ${item.name}`}
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(item.id, item.name);
        }}
        style={{
          position: "absolute",
          top: 12,
          right: 12,
          zIndex: 4,
          width: 34,
          height: 34,
          borderRadius: "50%",
          background: "#FFFFFF",
          color: wished ? "var(--maroon)" : "#1E191A",
          display: "grid",
          placeItems: "center",
          boxShadow: "0 6px 14px rgba(0,0,0,0.18)",
        }}
      >
        <Heart size={15} fill={wished ? "currentColor" : "none"} />
      </button>

      {/* Bottom Left Price */}
      <div
        style={{
          position: "absolute",
          left: 14,
          bottom: 14,
          zIndex: 4,
          color: "#FFFFFF",
          fontWeight: 700,
          fontSize: 13.5,
          textShadow: "0 2px 8px rgba(0,0,0,0.65)",
        }}
      >
        {formatINR(item.price)}
      </div>

      {/* Bottom Right Round Black Plus Button */}
      <button
        aria-label={`Add ${item.name} to bag`}
        onClick={(e) => {
          e.stopPropagation();
          addToBag({
            id: item.id,
            name: item.name,
            price: item.price,
            size: "38",
            img: item.frontImg,
          });
        }}
        style={{
          position: "absolute",
          right: 12,
          bottom: 12,
          zIndex: 4,
          width: 38,
          height: 38,
          borderRadius: "50%",
          background: "#121011",
          color: "#FFFFFF",
          border: "1.5px solid rgba(255,255,255,0.65)",
          display: "grid",
          placeItems: "center",
          boxShadow: "0 8px 18px rgba(0,0,0,0.3)",
        }}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}

export default function PickAKurtiSection() {
  const featured = KURTIS.slice(0, 7);

  return (
    <section
      id="pick-a-kurti"
      style={{
        background: "#FFFFFF",
        paddingBlock: "clamp(54px, 7vw, 90px)",
        overflow: "hidden",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 16,
            marginBottom: 30,
          }}
        >
          <h2
            style={{
              fontSize: "clamp(34px, 4.8vw, 54px)",
              fontWeight: 800,
              letterSpacing: "-0.025em",
            }}
          >
            Pick a <span style={{ color: "var(--maroon)" }}>Kurti</span>
          </h2>

          <p style={{ maxWidth: "34ch", fontSize: 13.5, color: "var(--muted)", textAlign: "right" }}>
            Tilt a card, press it, inspect the needlework. Hit{" "}
            <span
              style={{
                display: "inline-grid",
                placeItems: "center",
                width: 18,
                height: 18,
                borderRadius: "50%",
                background: "#141112",
                color: "#fff",
                fontSize: 12,
                fontWeight: 800,
                verticalAlign: "middle",
              }}
            >
              +
            </span>{" "}
            to drop a kurti into your bag.
          </p>
        </div>
      </div>

      {/* Horizontal Curved Fan Track */}
      <div
        className="no-scrollbar"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "safe center",
          gap: 18,
          overflowX: "auto",
          paddingInline: 28,
          paddingTop: 22,
          paddingBottom: 92,
        }}
      >
        {featured.map((item, idx) => (
          <TiltKurtiCard key={item.id} item={item} index={idx} total={featured.length} />
        ))}
      </div>
    </section>
  );
}
