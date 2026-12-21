"use client";

import React, { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Heart, MessageCircle, ShoppingBag, X } from "lucide-react";
import { KURTIS, KurtiItem, RACK_CATEGORIES } from "@/data/catalog";
import { asset, formatINR } from "@/lib/base";
import { useStore } from "@/context/StoreContext";

export default function TheRackSection() {
  const {
    activeRackFilter,
    setActiveRackFilter,
    addToBag,
    toggleWishlist,
    isWishlisted,
    triggerSingleWhatsApp,
  } = useStore();

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<KurtiItem | null>(null);
  const [viewSide, setViewSide] = useState<"front" | "back">("front");
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (activeRackFilter === "all") return KURTIS;
    return KURTIS.filter((k) => k.category.includes(activeRackFilter));
  }, [activeRackFilter]);

  const activeCaptionItem =
    filtered.find((k) => k.id === hoveredId) || filtered[Math.floor(filtered.length / 2)] || KURTIS[0];

  const openDetail = (item: KurtiItem) => {
    setSelectedItem(item);
    setViewSide("front");
    setSelectedSize(null);
  };

  const navigateDetail = (dir: -1 | 1) => {
    if (!selectedItem) return;
    const list = filtered.length > 0 ? filtered : KURTIS;
    const idx = list.findIndex((x) => x.id === selectedItem.id);
    const nextIdx = (idx + dir + list.length) % list.length;
    setSelectedItem(list[nextIdx]);
    setViewSide("front");
    setSelectedSize(null);
  };

  return (
    <section
      id="rack"
      style={{
        position: "relative",
        background: "#FFFFFF",
        paddingBlock: "clamp(60px, 8vw, 102px)",
        overflow: "hidden",
      }}
    >
      <div className="container">
        {/* Centered Header */}
        <div style={{ textAlign: "center" }}>
          <div className="eyebrow-dash" style={{ justifyContent: "center" }}>
            THE COLLECTION
          </div>
          <h2
            style={{
              marginTop: 10,
              fontSize: "clamp(34px, 4.8vw, 54px)",
              fontWeight: 800,
              letterSpacing: "-0.025em",
            }}
          >
            Every kurti,{" "}
            <span className="gradient-maroon-gold">on the rail.</span>
          </h2>

          {/* Filter Chips with Counts */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 10,
              marginTop: 26,
            }}
          >
            {RACK_CATEGORIES.map((cat) => {
              const count =
                cat.key === "all"
                  ? KURTIS.length
                  : KURTIS.filter((k) => k.category.includes(cat.key as Exclude<typeof cat.key, "all">)).length;
              const isActive = activeRackFilter === cat.key;

              return (
                <button
                  key={cat.key}
                  onClick={() => setActiveRackFilter(cat.key)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "8px 16px",
                    borderRadius: 999,
                    fontSize: 13,
                    fontWeight: 600,
                    background: isActive ? "var(--maroon)" : "#FFFDF9",
                    color: isActive ? "#FFFFFF" : "#3A2D2F",
                    border: isActive
                      ? "1.5px solid var(--gold)"
                      : "1px solid rgba(198, 152, 64, 0.3)",
                    boxShadow: isActive ? "0 10px 24px rgba(123, 22, 38, 0.2)" : "none",
                    transition: "all 0.2s ease",
                  }}
                >
                  <span>{cat.label}</span>
                  <span
                    style={{
                      minWidth: 22,
                      height: 20,
                      borderRadius: 999,
                      paddingInline: 6,
                      fontSize: 11,
                      fontWeight: 700,
                      display: "grid",
                      placeItems: "center",
                      background: isActive ? "#FFFFFF" : "#F5EBE0",
                      color: isActive ? "var(--maroon)" : "#7B5B4A",
                    }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chrome Clothes Rail & Hangers */}
        <div
          style={{
            position: "relative",
            marginTop: 46,
            paddingTop: 14,
            filter: selectedItem ? "blur(10px)" : "none",
            opacity: selectedItem ? 0.35 : 1,
            transition: "filter 0.35s ease, opacity 0.35s ease",
          }}
        >
          {/* Sleek Chrome Rod */}
          <div
            aria-hidden
            style={{
              position: "relative",
              height: 9,
              borderRadius: 999,
              background:
                "linear-gradient(180deg, #F6F6F8 0%, #B4B6BE 48%, #777982 78%, #E4E4E8 100%)",
              boxShadow: "0 4px 12px rgba(0,0,0,0.16)",
              marginInline: 8,
            }}
          >
            <span
              style={{
                position: "absolute",
                left: -5,
                top: -2,
                width: 13,
                height: 13,
                borderRadius: "50%",
                background: "radial-gradient(circle at 35% 35%, #fff, #7e8088)",
              }}
            />
            <span
              style={{
                position: "absolute",
                right: -5,
                top: -2,
                width: 13,
                height: 13,
                borderRadius: "50%",
                background: "radial-gradient(circle at 35% 35%, #fff, #7e8088)",
              }}
            />
          </div>

          {/* Hanging Kurtis */}
          <div
            className="no-scrollbar"
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "safe center",
              overflowX: "auto",
              paddingTop: 0,
              paddingBottom: 24,
              paddingInline: 12,
              marginTop: -12,
              minHeight: 310,
            }}
          >
            {filtered.map((item) => {
              const isHover = hoveredId === item.id;
              return (
                <button
                  key={item.id}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => openDetail(item)}
                  aria-label={`Inspect ${item.name}`}
                  style={{
                    flexShrink: 0,
                    width: "clamp(135px, 12.5vw, 172px)",
                    marginInline: -14,
                    position: "relative",
                    zIndex: isHover ? 20 : 2,
                    transform: isHover ? "translateY(-6px) scale(1.1)" : "translateY(0) scale(1)",
                    transition: "transform 0.32s var(--ease), z-index 0s",
                    transformOrigin: "top center",
                  }}
                >
                  <img
                    src={asset(item.rackImg)}
                    alt={item.name}
                    draggable={false}
                    style={{
                      width: "100%",
                      height: "auto",
                      filter: isHover
                        ? "drop-shadow(0 24px 28px rgba(34,10,15,0.28))"
                        : "drop-shadow(0 10px 14px rgba(20,10,12,0.12))",
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Hover Caption */}
          <div style={{ textAlign: "center", marginTop: 8 }}>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 600,
                letterSpacing: "0.18em",
                color: "#52494B",
                textTransform: "uppercase",
              }}
            >
              {activeCaptionItem.name} · {formatINR(activeCaptionItem.price)}
            </div>
          </div>

          {/* Subtle Bottom Meta Row */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: 10,
              marginTop: 22,
              fontSize: 10.5,
              letterSpacing: "0.18em",
              color: "#8D8385",
              textTransform: "uppercase",
            }}
          >
            <span>EXPLORE THE COLLECTION · {filtered.length} PIECES · TAP ANY HANGER</span>
            <span>STUDIO PHOTOGRAPHY · @KURTI_COLLECTION_7788</span>
          </div>
        </div>
      </div>

      {/* Section 6: Rack Detail Overlay (Lift off the rail) */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.name}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 75,
            background: "rgba(255, 255, 255, 0.88)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px 20px",
            overflowY: "auto",
          }}
        >
          {/* Close Top Right */}
          <button
            onClick={() => setSelectedItem(null)}
            style={{
              position: "fixed",
              top: 24,
              right: 28,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.16em",
              padding: "8px 14px",
              borderRadius: 999,
              border: "1px solid rgba(20,17,18,0.14)",
              background: "#FFFFFF",
            }}
          >
            CLOSE <X size={15} />
          </button>

          {/* Left / Right Nav Arrows */}
          <button
            aria-label="Previous garment"
            onClick={() => navigateDetail(-1)}
            style={{
              position: "fixed",
              left: 20,
              top: "50%",
              transform: "translateY(-50%)",
              width: 44,
              height: 44,
              borderRadius: "50%",
              border: "1px solid rgba(20,17,18,0.16)",
              background: "#FFFFFF",
              display: "grid",
              placeItems: "center",
              boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
            }}
          >
            <ArrowLeft size={18} />
          </button>

          <button
            aria-label="Next garment"
            onClick={() => navigateDetail(1)}
            style={{
              position: "fixed",
              right: 20,
              top: "50%",
              transform: "translateY(-50%)",
              width: 44,
              height: 44,
              borderRadius: "50%",
              border: "1px solid rgba(20,17,18,0.16)",
              background: "#FFFFFF",
              display: "grid",
              placeItems: "center",
              boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
            }}
          >
            <ArrowRight size={18} />
          </button>

          {/* Centerpiece Card */}
          <div
            style={{
              maxWidth: 420,
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: "min(290px, 72vw)",
                aspectRatio: "3 / 4",
                borderRadius: 20,
                overflow: "hidden",
                boxShadow: "0 28px 60px rgba(28, 10, 14, 0.2)",
                border: "2px solid rgba(198, 152, 64, 0.45)",
                background: "#FAF6EF",
              }}
            >
              <img
                src={asset(viewSide === "front" ? selectedItem.frontImg : selectedItem.backImg)}
                alt={`${selectedItem.name} (${viewSide})`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 18%",
                }}
              />
            </div>

            <div
              style={{
                marginTop: 18,
                fontSize: 13.5,
                fontWeight: 800,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
              }}
            >
              {selectedItem.name}
            </div>

            <div style={{ marginTop: 4, fontSize: 14.5, fontWeight: 700, color: "var(--maroon)" }}>
              {formatINR(selectedItem.price)}{" "}
              <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 500 }}>
                · {selectedItem.fabric}
              </span>
            </div>

            {/* FRONT / BACK Toggle */}
            <div
              style={{
                marginTop: 14,
                display: "inline-flex",
                padding: 3,
                borderRadius: 999,
                border: "1px solid rgba(20,17,18,0.16)",
                background: "#FFFFFF",
              }}
            >
              {(["front", "back"] as const).map((side) => {
                const active = viewSide === side;
                return (
                  <button
                    key={side}
                    onClick={() => setViewSide(side)}
                    style={{
                      padding: "6px 16px",
                      borderRadius: 999,
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      background: active ? "#141112" : "transparent",
                      color: active ? "#FFFFFF" : "#5F5658",
                    }}
                  >
                    {side}
                  </button>
                );
              })}
            </div>

            {/* Size Chips */}
            <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap", justifyContent: "center" }}>
              {selectedItem.sizes.map((sz) => {
                const active = selectedSize === sz;
                return (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: "50%",
                      fontSize: 12,
                      fontWeight: 700,
                      border: active ? "1.5px solid var(--maroon)" : "1px solid rgba(20,17,18,0.18)",
                      background: active ? "var(--maroon)" : "#FFFFFF",
                      color: active ? "#FFFFFF" : "var(--ink)",
                    }}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>

            {/* Action Row */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 16 }}>
              <button
                disabled={!selectedSize}
                onClick={() => {
                  if (!selectedSize) return;
                  addToBag({
                    id: selectedItem.id,
                    name: selectedItem.name,
                    price: selectedItem.price,
                    size: selectedSize,
                    img: selectedItem.frontImg,
                  });
                  setSelectedItem(null);
                }}
                style={{
                  padding: "11px 28px",
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  background: selectedSize ? "var(--maroon)" : "#D5D2D0",
                  color: "#FFFFFF",
                  cursor: selectedSize ? "pointer" : "not-allowed",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <ShoppingBag size={14} />
                {selectedSize ? `Add Size ${selectedSize} to Bag` : "Select a Size"}
              </button>

              <button
                aria-label="Wishlist"
                onClick={() => toggleWishlist(selectedItem.id, selectedItem.name)}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  border: "1px solid rgba(20,17,18,0.18)",
                  background: "#FFFFFF",
                  display: "grid",
                  placeItems: "center",
                  color: isWishlisted(selectedItem.id) ? "var(--maroon)" : "var(--ink)",
                }}
              >
                <Heart size={16} fill={isWishlisted(selectedItem.id) ? "currentColor" : "none"} />
              </button>
            </div>

            <button
              onClick={() =>
                triggerSingleWhatsApp(selectedItem.name, selectedItem.price, selectedSize || "38")
              }
              style={{
                marginTop: 12,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 11.5,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--maroon)",
                borderBottom: "1px solid var(--maroon)",
                paddingBottom: 2,
              }}
            >
              <MessageCircle size={13} /> Order / Check Availability on WhatsApp
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
