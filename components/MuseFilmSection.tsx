"use client";

import React, { useRef, useState } from "react";
import { ArrowUpRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { FILM_LEFT_IMAGES, FILM_RIGHT_IMAGES } from "@/data/catalog";
import { asset } from "@/lib/base";

export default function MuseFilmSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setPlaying(true);
    } else {
      vid.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setMuted(vid.muted);
  };

  return (
    <section
      id="muse-film"
      style={{
        position: "relative",
        background: "#FFFFFF",
        paddingBlock: "clamp(64px, 8vw, 108px)",
        overflow: "hidden",
      }}
    >
      {/* Left Opposite Scrolling Photo Column */}
      <div className="side-col side-col-left" aria-hidden>
        <div className="film-col-up" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[...FILM_LEFT_IMAGES, ...FILM_LEFT_IMAGES].map((img, i) => (
            <div key={i} className="side-tile">
              <img src={asset(img)} alt="" loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      {/* Right Opposite Scrolling Photo Column */}
      <div className="side-col side-col-right" aria-hidden>
        <div className="film-col-down" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[...FILM_RIGHT_IMAGES, ...FILM_RIGHT_IMAGES].map((img, i) => (
            <div key={i} className="side-tile">
              <img src={asset(img)} alt="" loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      {/* Top and Bottom White Fade Masks over side columns */}
      <div className="col-fade-top" aria-hidden />
      <div className="col-fade-bottom" aria-hidden />

      {/* Center Content */}
      <div
        className="container"
        style={{
          position: "relative",
          zIndex: 5,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div className="eyebrow-dash" style={{ justifyContent: "center" }}>
          THE MUSE FILM
        </div>

        <h2
          style={{
            marginTop: 8,
            fontSize: "clamp(36px, 5vw, 58px)",
            fontWeight: 800,
            letterSpacing: "-0.025em",
          }}
        >
          Feel the <span className="gradient-maroon-gold">drape</span>
        </h2>

        {/* Gold-Framed 16:9 Video with Corner Brackets */}
        <div
          style={{
            position: "relative",
            width: "min(680px, 100%)",
            marginTop: 26,
            padding: 10,
            border: "1px solid rgba(198, 152, 64, 0.35)",
            borderRadius: 16,
            background: "#FFFFFF",
            boxShadow: "0 24px 60px rgba(34, 10, 15, 0.12)",
          }}
        >
          {/* Corner Brackets */}
          <span className="bracket tl" />
          <span className="bracket tr" />
          <span className="bracket bl" />
          <span className="bracket br" />

          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "16 / 9",
              borderRadius: 12,
              overflow: "hidden",
              background: "#1B0C10",
            }}
          >
            <video
              ref={videoRef}
              autoPlay
              loop
              muted={muted}
              playsInline
              poster={asset("/images/hero-poster.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            >
              <source src={asset("/videos/muse-film.mp4")} type="video/mp4" />
            </video>

            {/* Controls Overlay Pill */}
            <div
              style={{
                position: "absolute",
                bottom: 14,
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <button
                onClick={togglePlay}
                aria-label={playing ? "Pause film" : "Play film"}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 12px",
                  borderRadius: 999,
                  background: "rgba(20, 10, 12, 0.72)",
                  backdropFilter: "blur(8px)",
                  color: "#FFFFFF",
                  fontSize: 11,
                  fontWeight: 700,
                  border: "1px solid rgba(255,255,255,0.22)",
                }}
              >
                {playing ? <Pause size={12} /> : <Play size={12} />}
                {playing ? "PLAYING" : "PAUSED"}
              </button>

              <button
                onClick={toggleMute}
                aria-label={muted ? "Unmute film" : "Mute film"}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 12px",
                  borderRadius: 999,
                  background: "rgba(20, 10, 12, 0.72)",
                  backdropFilter: "blur(8px)",
                  color: "#FFFFFF",
                  fontSize: 11,
                  fontWeight: 700,
                  border: "1px solid rgba(255,255,255,0.22)",
                }}
              >
                {muted ? <VolumeX size={12} /> : <Volume2 size={12} />}
                {muted ? "SOUND OFF" : "SOUND ON"}
              </button>
            </div>
          </div>
        </div>

        <a
          href="#rack"
          className="pill-btn pill-btn-maroon"
          style={{ marginTop: 26 }}
        >
          <span>Purchase the Collection</span>
          <span className="pill-icon-circle">
            <ArrowUpRight size={16} />
          </span>
        </a>
      </div>

      <style jsx>{`
        .side-col {
          display: none;
          position: absolute;
          top: 0;
          bottom: 0;
          width: 175px;
          overflow: hidden;
          z-index: 1;
        }
        @media (min-width: 1120px) {
          .side-col {
            display: block;
          }
        }
        .side-col-left {
          left: 26px;
        }
        .side-col-right {
          right: 26px;
        }
        .side-tile {
          width: 100%;
          aspect-ratio: 3 / 3.8;
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.08);
        }
        .side-tile img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 20%;
        }
        .col-fade-top,
        .col-fade-bottom {
          position: absolute;
          left: 0;
          right: 0;
          height: 95px;
          z-index: 3;
          pointer-events: none;
        }
        .col-fade-top {
          top: 0;
          background: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0) 100%);
        }
        .col-fade-bottom {
          bottom: 0;
          background: linear-gradient(0deg, #ffffff 0%, rgba(255, 255, 255, 0) 100%);
        }
        .bracket {
          position: absolute;
          width: 16px;
          height: 16px;
          border-color: #c69840;
          border-style: solid;
          pointer-events: none;
        }
        .bracket.tl {
          top: -6px;
          left: -6px;
          border-width: 2px 0 0 2px;
        }
        .bracket.tr {
          top: -6px;
          right: -6px;
          border-width: 2px 2px 0 0;
        }
        .bracket.bl {
          bottom: -6px;
          left: -6px;
          border-width: 0 0 2px 2px;
        }
        .bracket.br {
          bottom: -6px;
          right: -6px;
          border-width: 0 2px 2px 0;
        }
      `}</style>
    </section>
  );
}
