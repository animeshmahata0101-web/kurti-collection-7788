"use client";

import React from "react";
import { MOODS } from "@/data/catalog";
import { asset } from "@/lib/base";
import { useStore } from "@/context/StoreContext";

export default function SixMoodsSection() {
  const { jumpToMood } = useStore();

  return (
    <section
      id="moods"
      style={{
        background: "#FFFFFF",
        paddingBlock: "clamp(64px, 8vw, 108px)",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 20,
            marginBottom: 46,
          }}
        >
          <div>
            <div className="eyebrow-dash">THE KURTI COLLECTION ARCHIVE</div>
            <h2
              style={{
                marginTop: 10,
                fontSize: "clamp(32px, 4.4vw, 52px)",
                fontWeight: 800,
                letterSpacing: "-0.025em",
                lineHeight: 1.08,
              }}
            >
              Six Moods.{" "}
              <span className="gradient-maroon-gold">Timeless Kurtis</span>
            </h2>
          </div>

          <p
            style={{
              maxWidth: "36ch",
              fontSize: 14,
              color: "var(--muted)",
              textAlign: "right",
              marginLeft: "auto",
            }}
          >
            Embroidered by hand, worn effortlessly. Six Chikankari stories, from
            quiet mornings to festive evenings.
          </p>
        </div>

        <div className="moods-grid">
          {MOODS.map((mood) => (
            <button
              key={mood.id}
              onClick={() => jumpToMood(mood.filterKey)}
              className="mood-arch-card"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 14,
                textAlign: "center",
                width: "100%",
              }}
            >
              <div className="arch-frame-wrap">
                {/* Gold Finial Crest */}
                <svg
                  width="24"
                  height="28"
                  viewBox="0 0 24 28"
                  style={{
                    position: "relative",
                    zIndex: 3,
                    marginBottom: -4,
                    filter: "drop-shadow(0 2px 4px rgba(198,152,64,0.3))",
                  }}
                >
                  <circle cx="12" cy="4" r="2.2" fill="#C69840" />
                  <path d="M12 7 L15 13 L12 16 L9 13 Z" fill="#C69840" />
                  <path d="M7 20 C9 17, 15 17, 17 20 L12 24 Z" fill="#B2832D" />
                </svg>

                {/* Gopuram / Temple Arch Masked Photo */}
                <div className="arch-window">
                  <img
                    src={asset(mood.img)}
                    alt={mood.label}
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center 20%",
                      transition: "transform 0.55s var(--ease)",
                    }}
                  />
                </div>
              </div>

              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  color: "#2E2526",
                  lineHeight: 1.4,
                }}
              >
                {mood.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <style jsx>{`
        .moods-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 28px 18px;
        }
        @media (min-width: 640px) {
          .moods-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 32px 24px;
          }
        }
        @media (min-width: 1024px) {
          .moods-grid {
            grid-template-columns: repeat(6, 1fr);
            gap: 22px;
          }
        }
        .arch-frame-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          transition: transform 0.4s var(--ease), filter 0.4s var(--ease);
        }
        .mood-arch-card:hover .arch-frame-wrap {
          transform: translateY(-8px);
          filter: drop-shadow(0 18px 28px rgba(123, 22, 38, 0.16));
        }
        .mood-arch-card:hover img {
          transform: scale(1.06);
        }
        .arch-window {
          width: 100%;
          aspect-ratio: 3 / 4.25;
          border: 1.5px solid #c69840;
          padding: 4px;
          background: #fff;
          clip-path: polygon(
            50% 0%,
            63% 7%,
            76% 12%,
            88% 20%,
            96% 30%,
            100% 42%,
            100% 100%,
            0% 100%,
            0% 42%,
            4% 30%,
            12% 20%,
            24% 12%,
            37% 7%
          );
          border-radius: 0 0 8px 8px;
          box-shadow: inset 0 0 0 1px rgba(198, 152, 64, 0.45);
          overflow: hidden;
        }
        .arch-window img {
          clip-path: polygon(
            50% 0%,
            63% 7%,
            76% 12%,
            88% 20%,
            96% 30%,
            100% 42%,
            100% 100%,
            0% 100%,
            0% 42%,
            4% 30%,
            12% 20%,
            24% 12%,
            37% 7%
          );
        }
      `}</style>
    </section>
  );
}
