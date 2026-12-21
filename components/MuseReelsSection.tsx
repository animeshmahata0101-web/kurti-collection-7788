"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, MessageCircle, Pause, Play, ShoppingBag, X } from "lucide-react";
import { KURTIS, MUSE_REELS, MuseReel } from "@/data/catalog";
import { asset, formatINR } from "@/lib/base";
import { useStore } from "@/context/StoreContext";

export default function MuseReelsSection() {
  const { addToBag, triggerSingleWhatsApp } = useStore();
  const [activeIdx, setActiveIdx] = useState(2);
  const [autoPlay, setAutoPlay] = useState(true);
  const [modalReel, setModalReel] = useState<MuseReel | null>(null);

  const total = MUSE_REELS.length;
  const next = () => setActiveIdx((i) => (i + 1) % total);
  const prev = () => setActiveIdx((i) => (i - 1 + total) % total);

  useEffect(() => {
    if (!autoPlay || modalReel) return;
    const t = setInterval(next, 4200);
    return () => clearInterval(t);
  }, [autoPlay, modalReel]);

  const linkedKurti = modalReel
    ? KURTIS.find((k) => k.id === modalReel.linkedKurtiId) || KURTIS[0]
    : null;

  return (
    <section
      id="reels"
      style={{
        background: "#FFFFFF",
        paddingBlock: "clamp(60px, 8vw, 102px)",
        overflow: "hidden",
      }}
    >
      <div className="container">
        {/* Header Row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 20,
            marginBottom: 40,
          }}
        >
          <div>
            <div className="eyebrow-dash">THE MUSE REELS</div>
            <h2
              style={{
                marginTop: 8,
                fontSize: "clamp(34px, 4.8vw, 54px)",
                fontWeight: 800,
                letterSpacing: "-0.025em",
              }}
            >
              Chikankari,{" "}
              <span className="gradient-maroon-gold">in motion.</span>
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12 }}>
            <p style={{ maxWidth: "40ch", fontSize: 13.5, color: "var(--muted)", textAlign: "right" }}>
              Five reels captured in natural light — tonal embroidery, flowing mulmul, and festive
              sequins. Tap the centre reel to watch full screen.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button
                aria-label="Previous reel"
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
                <ArrowLeft size={15} />
              </button>
              <button
                aria-label={autoPlay ? "Pause carousel" : "Play carousel"}
                onClick={() => setAutoPlay((p) => !p)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "#1B1214",
                  color: "#FFFFFF",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                {autoPlay ? <Pause size={14} /> : <Play size={14} />}
              </button>
              <button
                aria-label="Next reel"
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
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* 3D Curved Arc Stage */}
        <div
          style={{
            position: "relative",
            height: "clamp(380px, 46vw, 480px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: "1400px",
          }}
        >
          {MUSE_REELS.map((reel, idx) => {
            let offset = idx - activeIdx;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;
            const abs = Math.abs(offset);
            const isCenter = offset === 0;

            const tx = offset * 195;
            const tz = -abs * 110;
            const ry = offset * -14;
            const scale = isCenter ? 1.04 : abs === 1 ? 0.88 : 0.72;
            const opacity = isCenter ? 1 : abs === 1 ? 0.9 : 0.55;

            return (
              <div
                key={reel.id}
                onClick={() => (isCenter ? setModalReel(reel) : setActiveIdx(idx))}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    isCenter ? setModalReel(reel) : setActiveIdx(idx);
                  }
                }}
                style={{
                  position: "absolute",
                  width: "clamp(185px, 20vw, 232px)",
                  aspectRatio: "9 / 15.2",
                  borderRadius: 18,
                  overflow: "hidden",
                  cursor: "pointer",
                  transform: `translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${scale})`,
                  opacity,
                  zIndex: 10 - abs,
                  transition: "all 0.55s var(--ease)",
                  boxShadow: isCenter
                    ? "0 28px 60px rgba(24, 10, 14, 0.28)"
                    : "0 14px 32px rgba(24, 10, 14, 0.14)",
                  border: isCenter
                    ? "2px solid rgba(198, 152, 64, 0.75)"
                    : "1px solid rgba(255,255,255,0.25)",
                  background: "#160B0E",
                }}
              >
                {isCenter ? (
                  <video
                    src={asset(reel.video)}
                    poster={asset(reel.poster)}
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  <img
                    src={asset(reel.poster)}
                    alt={reel.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 20%" }}
                  />
                )}

                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, transparent 32%, transparent 56%, rgba(14,6,8,0.88) 100%)",
                  }}
                />

                {/* Top Meta Pill */}
                <div
                  style={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    right: 10,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: 9.5,
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    color: "#FFFFFF",
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      padding: "4px 8px",
                      borderRadius: 999,
                      background: "rgba(18, 10, 12, 0.56)",
                      backdropFilter: "blur(6px)",
                    }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: isCenter ? "#E14B5A" : "#E2BA68",
                      }}
                    />
                    {reel.number}
                  </span>
                  <span style={{ opacity: 0.9 }}>{reel.duration}</span>
                </div>

                {/* Center Play Icon */}
                {isCenter && (
                  <div
                    style={{
                      position: "absolute",
                      top: "46%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      width: 52,
                      height: 52,
                      borderRadius: "50%",
                      background: "rgba(255, 250, 240, 0.9)",
                      color: "#1A0E10",
                      display: "grid",
                      placeItems: "center",
                      boxShadow: "0 10px 24px rgba(0,0,0,0.28)",
                    }}
                  >
                    <Play size={18} fill="currentColor" style={{ marginLeft: 2 }} />
                  </div>
                )}

                {/* Bottom Caption */}
                <div
                  style={{
                    position: "absolute",
                    left: 14,
                    right: 14,
                    bottom: 14,
                    color: "#FFFFFF",
                  }}
                >
                  <div
                    style={{
                      fontSize: 9,
                      fontWeight: 700,
                      letterSpacing: "0.16em",
                      color: "#E5C377",
                    }}
                  >
                    {reel.fabric}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.15, marginTop: 2 }}>
                    {reel.title}
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.76)", marginTop: 3 }}>
                    {reel.location}
                  </div>
                  {isCenter && (
                    <div
                      style={{
                        marginTop: 8,
                        height: 3,
                        borderRadius: 999,
                        background: "rgba(255,255,255,0.25)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: "48%",
                          height: "100%",
                          background: "linear-gradient(90deg, #E5C377, #D98A3A)",
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Reel Modal */}
      {modalReel && linkedKurti && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 85,
            background: "rgba(16, 6, 9, 0.92)",
            backdropFilter: "blur(12px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
          }}
        >
          <button
            aria-label="Close reel"
            onClick={() => setModalReel(null)}
            style={{
              position: "fixed",
              top: 20,
              right: 20,
              width: 42,
              height: 42,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.12)",
              color: "#fff",
              display: "grid",
              placeItems: "center",
            }}
          >
            <X size={20} />
          </button>

          <div
            style={{
              width: "min(360px, 100%)",
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div
              style={{
                position: "relative",
                aspectRatio: "9 / 16",
                borderRadius: 20,
                overflow: "hidden",
                border: "1.5px solid rgba(229,195,119,0.5)",
                background: "#000",
              }}
            >
              <video
                src={asset(modalReel.video)}
                autoPlay
                loop
                controls
                playsInline
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            <div
              style={{
                background: "#260B11",
                border: "1px solid rgba(229,195,119,0.3)",
                borderRadius: 16,
                padding: 14,
                color: "#fff",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 10,
              }}
            >
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>{linkedKurti.name}</div>
                <div style={{ fontSize: 12.5, color: "#E5C377", fontWeight: 700 }}>
                  {formatINR(linkedKurti.price)}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  onClick={() =>
                    addToBag({
                      id: linkedKurti.id,
                      name: linkedKurti.name,
                      price: linkedKurti.price,
                      size: "38",
                      img: linkedKurti.frontImg,
                    })
                  }
                  style={{
                    padding: "8px 12px",
                    borderRadius: 999,
                    background: "var(--maroon)",
                    color: "#fff",
                    fontSize: 12,
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <ShoppingBag size={13} /> Bag
                </button>
                <button
                  onClick={() => triggerSingleWhatsApp(linkedKurti.name, linkedKurti.price, "38")}
                  style={{
                    padding: "8px 12px",
                    borderRadius: 999,
                    background: "#1E8E4E",
                    color: "#fff",
                    fontSize: 12,
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <MessageCircle size={13} /> WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
