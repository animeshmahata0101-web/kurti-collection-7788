"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Heart, Menu, ShoppingBag, X } from "lucide-react";
import { site } from "@/data/site";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { href: "#hero", label: "Home" },
  { href: "#moods", label: "Moods" },
  { href: "#try-the-look", label: "Try the Look" },
  { href: "#pick-a-kurti", label: "Pick a Kurti" },
  { href: "#rack", label: "The Rack" },
  { href: "#muse-film", label: "The Muse" },
  { href: "#festive", label: "Festive" },
];

export default function Navbar() {
  const { totalItems, wishlist, setBagOpen, setWishlistOpen, triggerWhatsAppOrder } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("#hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 16,
          left: 0,
          right: 0,
          zIndex: 60,
          display: "flex",
          justifyContent: "center",
          paddingInline: 16,
          pointerEvents: "none",
        }}
      >
        <nav
          aria-label="Primary Navigation"
          style={{
            pointerEvents: "auto",
            width: "min(1180px, 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            padding: "8px 10px 8px 18px",
            borderRadius: 999,
            background: scrolled ? "rgba(38, 13, 18, 0.92)" : "rgba(42, 16, 20, 0.72)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            border: "1px solid rgba(229, 195, 119, 0.34)",
            boxShadow: "0 18px 42px rgba(18, 5, 8, 0.32)",
            color: "#fff",
            transition: "background 0.3s ease",
          }}
        >
          {/* Logo Mark */}
          <a
            href="#hero"
            onClick={() => setActiveId("#hero")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #E5C377 0%, #B37E2A 100%)",
                display: "grid",
                placeItems: "center",
                color: "#2B0B11",
                fontWeight: 800,
                fontSize: 12,
                letterSpacing: "0.04em",
                boxShadow: "inset 0 1px 2px rgba(255,255,255,0.5)",
              }}
            >
              KC
            </div>
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.05 }}>
              <span
                style={{
                  fontWeight: 700,
                  fontSize: 13,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#F9E9C8",
                }}
              >
                {site.name}
              </span>
              <span style={{ fontSize: 9.5, letterSpacing: "0.16em", color: "rgba(255,255,255,0.68)" }}>
                CHIKANKARI STUDIO
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div
            className="desktop-nav-links"
            style={{
              display: "none",
              alignItems: "center",
              gap: 4,
            }}
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveId(link.href)}
                  style={{
                    padding: "7px 14px",
                    borderRadius: 999,
                    fontSize: 12.5,
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                    background: isActive
                      ? "linear-gradient(135deg, #E2BA68 0%, #C69840 100%)"
                      : "transparent",
                    color: isActive ? "#230B10" : "rgba(255,255,255,0.86)",
                    transition: "all 0.2s ease",
                  }}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Right Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              aria-label="Open Wishlist"
              onClick={() => setWishlistOpen(true)}
              style={{
                position: "relative",
                width: 38,
                height: 38,
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.22)",
                display: "grid",
                placeItems: "center",
                background: "rgba(255,255,255,0.06)",
              }}
            >
              <Heart size={16} />
              {wishlist.length > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: -3,
                    right: -3,
                    minWidth: 17,
                    height: 17,
                    borderRadius: 999,
                    background: "#E2BA68",
                    color: "#220A0E",
                    fontSize: 10,
                    fontWeight: 800,
                    display: "grid",
                    placeItems: "center",
                    paddingInline: 4,
                  }}
                >
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              aria-label="Open Shopping Bag"
              onClick={() => setBagOpen(true)}
              style={{
                position: "relative",
                width: 38,
                height: 38,
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.22)",
                display: "grid",
                placeItems: "center",
                background: "rgba(255,255,255,0.06)",
              }}
            >
              <ShoppingBag size={16} />
              {totalItems > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: -3,
                    right: -3,
                    minWidth: 17,
                    height: 17,
                    borderRadius: 999,
                    background: "#E2BA68",
                    color: "#220A0E",
                    fontSize: 10,
                    fontWeight: 800,
                    display: "grid",
                    placeItems: "center",
                    paddingInline: 4,
                  }}
                >
                  {totalItems}
                </span>
              )}
            </button>

            <button
              onClick={() => triggerWhatsAppOrder()}
              className="nav-wa-btn"
              style={{
                display: "none",
                alignItems: "center",
                gap: 8,
                padding: "5px 6px 5px 15px",
                borderRadius: 999,
                background: "#8D182A",
                border: "1px solid rgba(229,195,119,0.45)",
                color: "#fff",
                fontSize: 12.5,
                fontWeight: 700,
                whiteSpace: "nowrap",
              }}
            >
              <span>WhatsApp Order</span>
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: "#fff",
                  color: "#7B1626",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <ArrowRight size={14} />
              </span>
            </button>

            <button
              aria-label="Open Menu"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              style={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.22)",
                display: "grid",
                placeItems: "center",
              }}
            >
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 80,
            background: "rgba(24, 8, 12, 0.96)",
            color: "#fff",
            display: "flex",
            flexDirection: "column",
            padding: 24,
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontWeight: 700, letterSpacing: "0.14em", fontSize: 14, color: "#E5C377" }}>
              {site.name.toUpperCase()}
            </span>
            <button
              aria-label="Close Menu"
              onClick={() => setMobileOpen(false)}
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.2)",
                display: "grid",
                placeItems: "center",
              }}
            >
              <X size={20} />
            </button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActiveId(link.href);
                  setMobileOpen(false);
                }}
                style={{
                  fontSize: 26,
                  fontWeight: 700,
                  paddingBlock: 6,
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => {
              setMobileOpen(false);
              triggerWhatsAppOrder();
            }}
            className="pill-btn pill-btn-maroon"
            style={{ justifyContent: "space-between", padding: "12px 14px 12px 22px" }}
          >
            <span>Order on WhatsApp ({site.handle})</span>
            <span className="pill-icon-circle">
              <ArrowRight size={16} />
            </span>
          </button>
        </div>
      )}

      <style jsx>{`
        @media (min-width: 1024px) {
          .desktop-nav-links {
            display: flex !important;
          }
          .nav-wa-btn {
            display: inline-flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
