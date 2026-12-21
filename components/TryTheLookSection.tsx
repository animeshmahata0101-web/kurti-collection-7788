"use client";

import React, { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Heart, Plus, ShoppingBag } from "lucide-react";
import { TRY_LOOKS } from "@/data/catalog";
import { asset, formatINR } from "@/lib/base";
import { useStore } from "@/context/StoreContext";

export default function TryTheLookSection() {
  const { addToBag, addMultipleToBag, toggleWishlist, isWishlisted } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef<number | null>(null);

  const total = TRY_LOOKS.length;
  const activeLook = TRY_LOOKS[activeIndex];

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const rawSum = activeLook.pieces.reduce((s, p) => s + p.price, 0);
  const bundlePrice = Math.round(rawSum * 0.9);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (dx > 45) prev();
    else if (dx < -45) next();
  };

  const handleAddFullLook = () => {
    addMultipleToBag(
      activeLook.pieces.map((p) => ({
        id: p.id,
        name: p.name,
        price: Math.round(p.price * 0.9),
        size: p.size || "Free Size",
        img: p.img,
        note: `10% Bundle (${activeLook.title})`,
      })),
      `${activeLook.title} (Full Look · 10% off)`
    );
  };

  return (
    <section
      id="try-the-look"
      style={{
        background: "#FFFFFF",
        borderTop: "1px solid rgba(20,17,18,0.06)",
        paddingBlock: "clamp(56px, 7vw, 96px)",
        overflow: "hidden",
      }}
    >
      <div className="container">
        <div className="look-layout">
          {/* Left Stage: Drag/Tap Model Carousel */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div className="eyebrow-dash">STYLED HEAD TO TOE</div>
              <h2
                style={{
                  marginTop: 8,
                  fontSize: "clamp(34px, 4.8vw, 56px)",
                  fontWeight: 800,
                  letterSpacing: "-0.025em",
                  lineHeight: 1.04,
                }}
              >
                Try the <span style={{ color: "var(--maroon)" }}>Look.</span>
              </h2>
              <p style={{ marginTop: 8, fontSize: 14, color: "var(--muted)" }}>
                Seven Chikankari ensembles, styled head to toe. Tap or drag a look to inspect every piece.
              </p>
            </div>

            {/* Carousel Stage */}
            <div
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              style={{
                position: "relative",
                height: "clamp(360px, 46vw, 490px)",
                marginTop: 22,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                userSelect: "none",
                touchAction: "pan-y",
                cursor: "grab",
              }}
            >
              {TRY_LOOKS.map((look, idx) => {
                let offset = idx - activeIndex;
                if (offset > total / 2) offset -= total;
                if (offset < -total / 2) offset += total;
                const abs = Math.abs(offset);
                if (abs > 2) return null;

                const isCenter = offset === 0;
                const translateX = offset * 175;
                const scale = isCenter ? 1 : abs === 1 ? 0.78 : 0.6;
                const blurPx = isCenter ? 0 : abs === 1 ? 1.8 : 4;
                const opacity = isCenter ? 1 : abs === 1 ? 0.62 : 0.25;

                return (
                  <button
                    key={look.id}
                    type="button"
                    aria-label={`Select ${look.title}`}
                    onClick={() => setActiveIndex(idx)}
                    style={{
                      position: "absolute",
                      width: "clamp(205px, 23vw, 270px)",
                      aspectRatio: "3 / 4.2",
                      borderRadius: 18,
                      overflow: "hidden",
                      transform: `translateX(${translateX}px) scale(${scale})`,
                      filter: `blur(${blurPx}px)`,
                      opacity,
                      zIndex: 10 - abs,
                      transition: "all 0.55s var(--ease)",
                      boxShadow: isCenter
                        ? "0 28px 54px rgba(34, 10, 15, 0.22)"
                        : "0 12px 28px rgba(0, 0, 0, 0.08)",
                      border: isCenter ? "2px solid rgba(198, 152, 64, 0.65)" : "1px solid rgba(0,0,0,0.08)",
                      background: "#FAF5EE",
                    }}
                  >
                    <img
                      src={asset(look.modelImg)}
                      alt={look.title}
                      draggable={false}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center 18%",
                      }}
                    />
                  </button>
                );
              })}
            </div>

            {/* Bottom Controls */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                paddingTop: 14,
                borderTop: "1px solid rgba(20,17,18,0.08)",
                marginTop: 12,
              }}
            >
              <button
                aria-label="Previous look"
                onClick={prev}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  border: "1px solid var(--line)",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <ArrowLeft size={16} />
              </button>

              <div style={{ fontSize: 12.5, color: "var(--muted)", fontWeight: 600 }}>
                <strong style={{ color: "var(--ink)" }}>
                  {activeIndex + 1} of {total}
                </strong>{" "}
                · {activeLook.title}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="drag-hint" style={{ fontSize: 11.5, color: "#8C8183" }}>
                  • Scroll or drag
                </span>
                <button
                  aria-label="Next look"
                  onClick={next}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    border: "1px solid var(--line)",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel: In This Look */}
          <aside
            style={{
              border: "1px solid rgba(20,17,18,0.1)",
              borderRadius: 20,
              background: "#FFFFFF",
              padding: "20px 20px 18px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 18px 42px rgba(24, 10, 14, 0.05)",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingBottom: 12,
                  borderBottom: "1px solid rgba(20,17,18,0.08)",
                }}
              >
                <span style={{ fontSize: 14, fontWeight: 700 }}>In this look</span>
                <span style={{ fontSize: 11.5, color: "var(--muted)" }}>
                  {activeLook.pieces.length} pieces
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", marginTop: 6 }}>
                {activeLook.pieces.map((piece, i) => {
                  const wished = isWishlisted(piece.id);
                  return (
                    <div
                      key={piece.id}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "56px 1fr auto",
                        alignItems: "center",
                        gap: 12,
                        paddingBlock: 12,
                        borderBottom:
                          i < activeLook.pieces.length - 1
                            ? "1px solid rgba(20,17,18,0.07)"
                            : "none",
                      }}
                    >
                      <div
                        style={{
                          position: "relative",
                          width: 56,
                          height: 68,
                          borderRadius: 10,
                          overflow: "hidden",
                          background: "#F8F3EB",
                          border: "1px solid rgba(20,17,18,0.08)",
                        }}
                      >
                        <img
                          src={asset(piece.img)}
                          alt={piece.name}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            objectPosition: "center 25%",
                          }}
                        />
                        <span
                          style={{
                            position: "absolute",
                            top: 3,
                            right: 4,
                            fontSize: 9,
                            fontWeight: 800,
                            color: "rgba(255,255,255,0.92)",
                            textShadow: "0 1px 3px rgba(0,0,0,0.6)",
                          }}
                        >
                          {i + 1}
                        </span>
                      </div>

                      <div>
                        <div
                          style={{
                            fontSize: 9.5,
                            fontWeight: 700,
                            letterSpacing: "0.14em",
                            color: "#8B7D7F",
                          }}
                        >
                          {piece.brandTag}
                        </div>
                        <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.25, marginTop: 2 }}>
                          {piece.name}
                        </div>
                        <div style={{ fontSize: 12.5, color: "#4E4547", marginTop: 3, fontWeight: 600 }}>
                          {formatINR(piece.price)}
                        </div>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <button
                          aria-label={`Wishlist ${piece.name}`}
                          onClick={() => toggleWishlist(piece.id, piece.name)}
                          style={{
                            width: 30,
                            height: 30,
                            borderRadius: "50%",
                            display: "grid",
                            placeItems: "center",
                            color: wished ? "var(--maroon)" : "#6F6466",
                          }}
                        >
                          <Heart size={15} fill={wished ? "currentColor" : "none"} />
                        </button>
                        <button
                          aria-label={`Add ${piece.name} to bag`}
                          onClick={() =>
                            addToBag({
                              id: piece.id,
                              name: piece.name,
                              price: piece.price,
                              size: piece.size || "Free Size",
                              img: piece.img,
                            })
                          }
                          style={{
                            width: 30,
                            height: 30,
                            borderRadius: "50%",
                            border: "1px solid rgba(20,17,18,0.12)",
                            display: "grid",
                            placeItems: "center",
                          }}
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bundle Footer */}
            <div
              style={{
                paddingTop: 14,
                marginTop: 8,
                borderTop: "1px solid rgba(20,17,18,0.1)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 12,
                }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>Complete the look</div>
                  <div style={{ fontSize: 11.5, color: "var(--muted)" }}>
                    Bundle all {activeLook.pieces.length} pieces · save 10%
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span
                    style={{
                      fontSize: 12,
                      color: "#9B9092",
                      textDecoration: "line-through",
                      marginRight: 7,
                    }}
                  >
                    {formatINR(rawSum)}
                  </span>
                  <span style={{ fontSize: 18, fontWeight: 800, color: "var(--ink)" }}>
                    {formatINR(bundlePrice)}
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <button
                  onClick={handleAddFullLook}
                  className="pill-btn pill-btn-maroon"
                  style={{ flex: 1, justifyContent: "space-between", padding: "7px 8px 7px 20px" }}
                >
                  <span>Add full look to bag</span>
                  <span className="pill-icon-circle">
                    <ShoppingBag size={15} />
                  </span>
                </button>

                <button
                  aria-label={`Save ${activeLook.title}`}
                  onClick={() => toggleWishlist(activeLook.id, activeLook.title)}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    border: "1px solid rgba(20,17,18,0.16)",
                    display: "grid",
                    placeItems: "center",
                    color: isWishlisted(activeLook.id) ? "var(--maroon)" : "var(--ink)",
                  }}
                >
                  <Heart size={17} fill={isWishlisted(activeLook.id) ? "currentColor" : "none"} />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <style jsx>{`
        .look-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: 32px;
        }
        @media (min-width: 1024px) {
          .look-layout {
            grid-template-columns: minmax(0, 1.45fr) minmax(330px, 0.9fr);
            gap: 36px;
            align-items: stretch;
          }
        }
        @media (max-width: 639px) {
          .drag-hint {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
