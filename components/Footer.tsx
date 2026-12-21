"use client";

import React, { useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { useStore } from "@/context/StoreContext";

const FABRIC_SWATCHES = [
  { name: "Crimson Wine", hex: "#9E1B2B" },
  { name: "Midnight Black", hex: "#241F26" },
  { name: "Rani Magenta", hex: "#C81859" },
  { name: "Haldi Mustard", hex: "#E5A024" },
  { name: "Lavender Mist", hex: "#754AA3" },
  { name: "Royal Cobalt", hex: "#1B468C" },
];

export default function Footer() {
  const { triggerWhatsAppOrder, showToast } = useStore();
  const [phoneInput, setPhoneInput] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneInput.trim()) return;
    showToast(`Saved ${phoneInput} for new Chikankari drop alerts`);
    setPhoneInput("");
  };

  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #4B0C17 0%, #2A070D 100%)",
        color: "#F9F2E8",
        borderTop: "2px solid rgba(198, 152, 64, 0.4)",
        paddingTop: 64,
        paddingBottom: 34,
      }}
    >
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #E5C377 0%, #B37E2A 100%)",
                  display: "grid",
                  placeItems: "center",
                  color: "#2B0B11",
                  fontWeight: 800,
                  fontSize: 15,
                }}
              >
                KC
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 16, letterSpacing: "0.14em", color: "#F7E2B2" }}>
                  {site.name.toUpperCase()}
                </div>
                <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.7)" }}>
                  {site.handle} · Lucknowi Chikankari
                </div>
              </div>
            </div>

            <p style={{ marginTop: 16, fontSize: 13.5, color: "rgba(255,255,255,0.78)", maxWidth: "36ch", lineHeight: 1.65 }}>
              Hand-embroidered Chikankari kurtis, scalloped Anarkalis, and breathable festive sets
              delivered directly via WhatsApp.
            </p>

            {/* Color Swatches */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 18 }}>
              {FABRIC_SWATCHES.map((s) => (
                <span
                  key={s.name}
                  title={s.name}
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    background: s.hex,
                    border: "1.5px solid rgba(255,255,255,0.45)",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "#E5C377", marginBottom: 14 }}>
              EXPLORE THE STORE
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 20px", fontSize: 13.5 }}>
              <a href="#hero">Home</a>
              <a href="#moods">Six Moods</a>
              <a href="#try-the-look">Try the Look</a>
              <a href="#pick-a-kurti">Pick a Kurti</a>
              <a href="#rack">The Rack</a>
              <a href="#muse-film">The Muse Film</a>
              <a href="#reels">Muse Reels</a>
              <a href="#festive">Festive Edit</a>
            </div>
          </div>

          {/* Connect & Drop Alerts */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "#E5C377", marginBottom: 14 }}>
              DIRECT ORDERS & UPDATES
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "8px 14px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.22)",
                  fontSize: 12.5,
                  fontWeight: 600,
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>{" "}
                {site.handle}
              </a>

              <button
                onClick={() => triggerWhatsAppOrder()}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "8px 14px",
                  borderRadius: 999,
                  background: "#1B8A4B",
                  color: "#fff",
                  fontSize: 12.5,
                  fontWeight: 700,
                }}
              >
                <MessageCircle size={14} /> WhatsApp Us
              </button>
            </div>

            <form onSubmit={handleSubscribe} style={{ display: "flex", gap: 8 }}>
              <input
                type="text"
                placeholder="WhatsApp number for new drops"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                style={{
                  flex: 1,
                  padding: "10px 14px",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.22)",
                  background: "rgba(255,255,255,0.07)",
                  color: "#fff",
                  fontSize: 12.5,
                }}
              />
              <button
                type="submit"
                aria-label="Join drop list"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "#E5C377",
                  color: "#28080E",
                  display: "grid",
                  placeItems: "center",
                  flexShrink: 0,
                }}
              >
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>

        <div
          style={{
            marginTop: 44,
            paddingTop: 20,
            borderTop: "1px solid rgba(255,255,255,0.12)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 12,
            fontSize: 12,
            color: "rgba(255,255,255,0.62)",
          }}
        >
          <span>© {new Date().getFullYear()} {site.name} ({site.handle}). All rights reserved.</span>
          <span>Handcrafted Chikankari Showcase · WhatsApp Direct Checkout</span>
        </div>
      </div>

      <style jsx>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 36px;
        }
        @media (min-width: 900px) {
          .footer-grid {
            grid-template-columns: 1.2fr 1fr 1.2fr;
            gap: 44px;
          }
        }
      `}</style>
    </footer>
  );
}
