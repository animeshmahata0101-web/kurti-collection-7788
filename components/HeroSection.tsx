"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { asset } from "@/lib/base";

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "min(92vh, 840px)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        background: "#1E090D",
        color: "#fff",
        overflow: "hidden",
      }}
    >
      {/* Motion Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster={asset("/images/hero-poster.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 20%",
          filter: "brightness(0.86) contrast(1.04)",
        }}
      >
        <source src={asset("/videos/hero-loop.mp4")} type="video/mp4" />
      </video>

      {/* Rich Editorial Scrim */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(28,8,12,0.52) 0%, rgba(28,8,12,0.28) 45%, rgba(24,6,10,0.88) 88%, rgba(24,6,10,0.96) 100%)",
        }}
      />

      {/* Foreground Content */}
      <div
        className="container"
        style={{
          position: "relative",
          zIndex: 2,
          paddingTop: 140,
          paddingBottom: 46,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 14px",
            borderRadius: 999,
            background: "rgba(32, 10, 14, 0.72)",
            border: "1px solid rgba(229, 195, 119, 0.42)",
            backdropFilter: "blur(8px)",
            fontSize: 10.5,
            fontWeight: 700,
            letterSpacing: "0.18em",
            color: "#E8CB85",
            marginBottom: 18,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#E8CB85",
            }}
          />
          {site.heroEyebrow}
        </div>

        <h1
          style={{
            fontSize: "clamp(46px, 7.2vw, 88px)",
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.03em",
            maxWidth: "14ch",
            textShadow: "0 12px 40px rgba(0,0,0,0.35)",
          }}
        >
          {site.tagline}
        </h1>

        <p
          style={{
            marginTop: 16,
            maxWidth: "56ch",
            fontSize: "clamp(14.5px, 1.4vw, 17px)",
            color: "rgba(255,255,255,0.88)",
            lineHeight: 1.55,
          }}
        >
          {site.heroSubtitle}
        </p>

        <div
          style={{
            marginTop: 26,
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <a href="#try-the-look" className="pill-btn pill-btn-maroon">
            <span>Try the Look</span>
            <span className="pill-icon-circle">
              <ArrowUpRight size={16} />
            </span>
          </a>

          <a href="#rack" className="pill-btn pill-btn-white">
            <span>Browse the Rack</span>
            <span className="pill-icon-circle">
              <ArrowUpRight size={16} />
            </span>
          </a>
        </div>
      </div>

      {/* Bottom Maroon Ticker Strip */}
      <div
        style={{
          position: "relative",
          zIndex: 3,
          background: "#3B0912",
          borderTop: "1px solid rgba(229, 195, 119, 0.3)",
          borderBottom: "1px solid rgba(229, 195, 119, 0.25)",
          paddingBlock: 11,
          overflow: "hidden",
        }}
      >
        <div className="ticker-track">
          {[...site.tickerItems, ...site.tickerItems].map((item, i) => (
            <div
              key={i}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                paddingInline: 22,
                whiteSpace: "nowrap",
                fontSize: 12.5,
              }}
            >
              <span style={{ color: "#E5C377", fontSize: 10 }}>◆</span>
              <span style={{ fontWeight: 800, letterSpacing: "0.14em", color: "#E5C377" }}>
                {item.label}
              </span>
              <span style={{ color: "rgba(255,255,255,0.82)" }}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
