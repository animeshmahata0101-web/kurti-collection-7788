"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Heart } from "lucide-react";
import { KURTIS } from "@/data/catalog";
import { asset, formatINR } from "@/lib/base";
import { useStore } from "@/context/StoreContext";

export default function FestiveCollectionSection() {
  const { addToBag, toggleWishlist, isWishlisted } = useStore();
  const festiveItems = KURTIS.filter((k) => k.isFestive);
  const [activeIdx, setActiveIdx] = useState(0);

  const total = festiveItems.length;
  const activeItem = festiveItems[activeIdx];
  const prev = () => setActiveIdx((i) => (i - 1 + total) % total);
  const next = () => setActiveIdx((i) => (i + 1) % total);

  return (
    <section
      id="festive"
      style={{
        background: "#FFFFFF",
        paddingBlock: "clamp(60px, 8vw, 108px)",
        overflow: "hidden",
      }}
    >
      <div className="container" style={{ textAlign: "center" }}>
        <div className="eyebrow-dash" style={{ justifyContent: "center" }}>
          FOR THE SANGEET AND EVERY CELEBRATION AFTER
        </div>
        <h2
          style={{
            marginTop: 8,
            fontSize: "clamp(34px, 4.8vw, 54px)",
            fontWeight: 800,
            letterSpacing: "-0.025em",
          }}
        >
          The Festive <span style={{ color: "var(--maroon)" }}>Collection</span>
        </h2>

        {/* Curved Arch Carousel */}
        <div
          style={{
            position: "relative",
            height: "clamp(360px, 44vw, 450px)",
            marginTop: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {festiveItems.map((item, idx) => {
            let offset = idx - activeIdx;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;
            const abs = Math.abs(offset);
            if (abs > 3) return null;

            const isCenter = offset === 0;
            const tx = offset * 185;
            const ty = Math.pow(abs, 1.7) * 18;
            const rot = offset * 9;
            const scale = isCenter ? 1.04 : abs === 1 ? 0.85 : abs === 2 ? 0.72 : 0.6;
            const opacity = isCenter ? 1 : abs === 1 ? 0.78 : abs === 2 ? 0.5 : 0.3;

            return (
              <button
                key={item.id}
                onClick={() => setActiveIdx(idx)}
                aria-label={`Select ${item.name}`}
                style={{
                  position: "absolute",
                  width: "clamp(195px, 21vw, 260px)",
                  aspectRatio: "3 / 4",
                  borderRadius: "999px 999px 14px 14px",
                  overflow: "hidden",
                  transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${scale})`,
                  opacity,
                  zIndex: 10 - abs,
                  transition: "all 0.55s var(--ease)",
                  border: isCenter
                    ? "2px solid var(--gold)"
                    : "1px solid rgba(198,152,64,0.28)",
                  boxShadow: isCenter
                    ? "0 26px 56px rgba(34, 10, 15, 0.2)"
                    : "0 10px 24px rgba(0,0,0,0.08)",
                  background: "#FAF5EE",
                }}
              >
                <img
                  src={asset(item.frontImg)}
                  alt={item.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center 18%",
                  }}
                />
                {item.discountTag && (
                  <span
                    style={{
                      position: "absolute",
                      top: 24,
                      right: 14,
                      padding: "3px 8px",
                      borderRadius: 6,
                      background: "var(--maroon)",
                      color: "#FFFFFF",
                      fontSize: 10.5,
                      fontWeight: 800,
                      transform: "rotate(-6deg)",
                    }}
                  >
                    {item.discountTag}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Item Info + Controls */}
        <div style={{ marginTop: 22 }}>
          <h3 style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.015em" }}>
            {activeItem.name}
          </h3>
          <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 4 }}>
            {activeItem.fabric} · {activeItem.embroidery}
          </p>
          <div
            style={{
              marginTop: 6,
              fontSize: 16,
              fontWeight: 800,
              color: "#B9852E",
            }}
          >
            {formatINR(activeItem.price)}
          </div>

          <div
            style={{
              marginTop: 18,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <button
              aria-label="Previous festive kurti"
              onClick={prev}
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: "1px solid var(--line)",
                display: "grid",
                placeItems: "center",
              }}
            >
              <ArrowLeft size={16} />
            </button>

            <button
              onClick={() =>
                addToBag({
                  id: activeItem.id,
                  name: activeItem.name,
                  price: activeItem.price,
                  size: "38",
                  img: activeItem.frontImg,
                })
              }
              style={{
                padding: "11px 30px",
                borderRadius: 999,
                background: "var(--maroon)",
                color: "#FFFFFF",
                fontSize: 13.5,
                fontWeight: 700,
                boxShadow: "0 12px 26px rgba(123, 22, 38, 0.25)",
              }}
            >
              Add to cart
            </button>

            <button
              aria-label={`Wishlist ${activeItem.name}`}
              onClick={() => toggleWishlist(activeItem.id, activeItem.name)}
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: "1px solid var(--line)",
                display: "grid",
                placeItems: "center",
                color: isWishlisted(activeItem.id) ? "var(--maroon)" : "var(--ink)",
              }}
            >
              <Heart size={16} fill={isWishlisted(activeItem.id) ? "currentColor" : "none"} />
            </button>

            <button
              aria-label="Next festive kurti"
              onClick={next}
              style={{
                width: 40,
                height: 40,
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
    </section>
  );
}
