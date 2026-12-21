"use client";

import React, { useState } from "react";
import { Check, Copy, ExternalLink, Heart, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { KURTIS, TRY_LOOKS } from "@/data/catalog";
import { site } from "@/data/site";
import { asset, formatINR } from "@/lib/base";
import { useStore } from "@/context/StoreContext";

export default function StoreOverlays() {
  const {
    bag,
    wishlist,
    bagOpen,
    wishlistOpen,
    whatsappModalText,
    toast,
    subtotal,
    setBagOpen,
    setWishlistOpen,
    setWhatsappModalText,
    updateQty,
    removeFromBag,
    clearBag,
    addToBag,
    toggleWishlist,
    triggerWhatsAppOrder,
    buildWhatsAppUrl,
    showToast,
  } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [customerNote, setCustomerNote] = useState("");
  const [copied, setCopied] = useState(false);

  // Resolve wishlisted items from KURTIS or TRY_LOOKS pieces
  const allCatalogPieces = [
    ...KURTIS.map((k) => ({
      id: k.id,
      name: k.name,
      price: k.price,
      img: k.frontImg,
      size: "38",
    })),
    ...TRY_LOOKS.flatMap((l) => [
      { id: l.id, name: l.title, price: Math.round(l.pieces.reduce((s, p) => s + p.price, 0) * 0.9), img: l.modelImg, size: "38" },
      ...l.pieces.map((p) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        img: p.img,
        size: p.size || "Free Size",
      })),
    ]),
  ];

  const wishlistedItems = wishlist
    .map((id) => allCatalogPieces.find((x) => x.id === id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const copyMsg = async () => {
    if (!whatsappModalText) return;
    try {
      await navigator.clipboard.writeText(whatsappModalText);
      setCopied(true);
      showToast("WhatsApp order message copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast("Copy failed — tap Open WhatsApp instead");
    }
  };

  return (
    <>
      {/* Shopping Bag Drawer */}
      {bagOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 90,
            background: "rgba(18, 6, 9, 0.55)",
            backdropFilter: "blur(6px)",
            display: "flex",
            justifyContent: "flex-end",
          }}
          onClick={() => setBagOpen(false)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(430px, 100%)",
              height: "100%",
              background: "#FFFFFF",
              display: "flex",
              flexDirection: "column",
              boxShadow: "-20px 0 60px rgba(0,0,0,0.22)",
            }}
          >
            <div
              style={{
                padding: "18px 20px",
                borderBottom: "1px solid var(--line)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <ShoppingBag size={18} color="var(--maroon)" />
                <span style={{ fontWeight: 800, fontSize: 16 }}>Your Bag ({bag.reduce((s, x) => s + x.qty, 0)})</span>
              </div>
              <button
                aria-label="Close bag"
                onClick={() => setBagOpen(false)}
                style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid var(--line)", display: "grid", placeItems: "center" }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>
              {bag.length === 0 ? (
                <div style={{ textAlign: "center", paddingBlock: 60, color: "var(--muted)" }}>
                  <ShoppingBag size={36} style={{ margin: "0 auto 12px", opacity: 0.4 }} />
                  <div style={{ fontWeight: 700, color: "var(--ink)" }}>Your bag is empty</div>
                  <p style={{ fontSize: 13, marginTop: 6 }}>
                    Tap any kurti on The Rack, Pick a Kurti, or Try the Look to add pieces.
                  </p>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {bag.map((item) => (
                    <div
                      key={`${item.id}-${item.size}`}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "68px 1fr",
                        gap: 12,
                        paddingBottom: 14,
                        borderBottom: "1px solid rgba(20,17,18,0.08)",
                      }}
                    >
                      <img
                        src={asset(item.img)}
                        alt={item.name}
                        style={{
                          width: 68,
                          height: 86,
                          objectFit: "cover",
                          objectPosition: "center 20%",
                          borderRadius: 10,
                          background: "#FAF5EE",
                        }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                          <div>
                            <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.25 }}>{item.name}</div>
                            <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 2 }}>
                              Size: {item.size} {item.note ? `· ${item.note}` : ""}
                            </div>
                          </div>
                          <button
                            aria-label="Remove item"
                            onClick={() => removeFromBag(item.id, item.size)}
                            style={{ color: "#9C8F91" }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>

                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                          <div
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              border: "1px solid var(--line)",
                              borderRadius: 999,
                              padding: "2px 6px",
                              gap: 10,
                            }}
                          >
                            <button onClick={() => updateQty(item.id, item.size, -1)} aria-label="Decrease quantity">
                              <Minus size={12} />
                            </button>
                            <span style={{ fontSize: 12.5, fontWeight: 700 }}>{item.qty}</span>
                            <button onClick={() => updateQty(item.id, item.size, 1)} aria-label="Increase quantity">
                              <Plus size={12} />
                            </button>
                          </div>
                          <span style={{ fontSize: 14, fontWeight: 800 }}>
                            {formatINR(item.price * item.qty)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Optional WhatsApp Delivery Details */}
                  <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: "0.1em", color: "var(--muted)", textTransform: "uppercase" }}>
                      Optional Details for WhatsApp Order
                    </div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      style={{
                        padding: "9px 12px",
                        borderRadius: 10,
                        border: "1px solid var(--line)",
                        fontSize: 13,
                      }}
                    />
                    <input
                      type="text"
                      placeholder="City / Pincode"
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      style={{
                        padding: "9px 12px",
                        borderRadius: 10,
                        border: "1px solid var(--line)",
                        fontSize: 13,
                      }}
                    />
                    <input
                      type="text"
                      placeholder="Custom sleeve / length note (optional)"
                      value={customerNote}
                      onChange={(e) => setCustomerNote(e.target.value)}
                      style={{
                        padding: "9px 12px",
                        borderRadius: 10,
                        border: "1px solid var(--line)",
                        fontSize: 13,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {bag.length > 0 && (
              <div style={{ padding: 20, borderTop: "1px solid var(--line)", background: "#FCF9F4" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
                  <span style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600 }}>Subtotal</span>
                  <span style={{ fontSize: 20, fontWeight: 800 }}>{formatINR(subtotal)}</span>
                </div>

                <button
                  onClick={() => triggerWhatsAppOrder(customerName, customerCity, customerNote)}
                  style={{
                    width: "100%",
                    padding: "13px 18px",
                    borderRadius: 999,
                    background: "#1B8A4B",
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: 14,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    boxShadow: "0 12px 26px rgba(27, 138, 75, 0.25)",
                  }}
                >
                  <MessageCircle size={17} />
                  Order on WhatsApp
                </button>

                <button
                  onClick={clearBag}
                  style={{
                    width: "100%",
                    marginTop: 8,
                    paddingBlock: 6,
                    fontSize: 12,
                    color: "var(--muted)",
                  }}
                >
                  Clear bag
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Wishlist Drawer */}
      {wishlistOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 90,
            background: "rgba(18, 6, 9, 0.55)",
            backdropFilter: "blur(6px)",
            display: "flex",
            justifyContent: "flex-end",
          }}
          onClick={() => setWishlistOpen(false)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(400px, 100%)",
              height: "100%",
              background: "#FFFFFF",
              display: "flex",
              flexDirection: "column",
              boxShadow: "-20px 0 60px rgba(0,0,0,0.22)",
            }}
          >
            <div
              style={{
                padding: "18px 20px",
                borderBottom: "1px solid var(--line)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Heart size={18} color="var(--maroon)" fill="var(--maroon)" />
                <span style={{ fontWeight: 800, fontSize: 16 }}>Saved Wishlist ({wishlistedItems.length})</span>
              </div>
              <button
                aria-label="Close wishlist"
                onClick={() => setWishlistOpen(false)}
                style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid var(--line)", display: "grid", placeItems: "center" }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>
              {wishlistedItems.length === 0 ? (
                <div style={{ textAlign: "center", paddingBlock: 60, color: "var(--muted)" }}>
                  <Heart size={36} style={{ margin: "0 auto 12px", opacity: 0.35 }} />
                  <div style={{ fontWeight: 700, color: "var(--ink)" }}>No saved kurtis yet</div>
                  <p style={{ fontSize: 13, marginTop: 6 }}>
                    Tap the heart icon on any kurti or styled look to save it here.
                  </p>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {wishlistedItems.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "64px 1fr",
                        gap: 12,
                        paddingBottom: 14,
                        borderBottom: "1px solid rgba(20,17,18,0.08)",
                      }}
                    >
                      <img
                        src={asset(item.img)}
                        alt={item.name}
                        style={{
                          width: 64,
                          height: 82,
                          objectFit: "cover",
                          objectPosition: "center 20%",
                          borderRadius: 10,
                        }}
                      />
                      <div>
                        <div style={{ fontSize: 13.5, fontWeight: 700 }}>{item.name}</div>
                        <div style={{ fontSize: 13, color: "var(--maroon)", fontWeight: 700, marginTop: 2 }}>
                          {formatINR(item.price)}
                        </div>
                        <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                          <button
                            onClick={() => {
                              addToBag({
                                id: item.id,
                                name: item.name,
                                price: item.price,
                                size: item.size,
                                img: item.img,
                              });
                              setWishlistOpen(false);
                              setBagOpen(true);
                            }}
                            style={{
                              padding: "6px 12px",
                              borderRadius: 999,
                              background: "var(--maroon)",
                              color: "#fff",
                              fontSize: 11.5,
                              fontWeight: 700,
                            }}
                          >
                            Move to Bag
                          </button>
                          <button
                            onClick={() => toggleWishlist(item.id, item.name)}
                            style={{
                              padding: "6px 10px",
                              borderRadius: 999,
                              border: "1px solid var(--line)",
                              fontSize: 11.5,
                              color: "var(--muted)",
                            }}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* WhatsApp Order Preview Modal */}
      {whatsappModalText && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 95,
            background: "rgba(18, 6, 9, 0.72)",
            backdropFilter: "blur(8px)",
            display: "grid",
            placeItems: "center",
            padding: 20,
          }}
          onClick={() => setWhatsappModalText(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(460px, 100%)",
              background: "#FFFFFF",
              borderRadius: 22,
              padding: 24,
              boxShadow: "0 28px 70px rgba(0,0,0,0.3)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "50%",
                    background: "#E8F7EE",
                    color: "#1B8A4B",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <MessageCircle size={18} />
                </span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 16 }}>WhatsApp Order Summary</div>
                  <div style={{ fontSize: 11.5, color: "var(--muted)" }}>{site.name} · {site.handle}</div>
                </div>
              </div>
              <button
                aria-label="Close WhatsApp preview"
                onClick={() => setWhatsappModalText(null)}
                style={{ width: 32, height: 32, borderRadius: "50%", border: "1px solid var(--line)", display: "grid", placeItems: "center" }}
              >
                <X size={15} />
              </button>
            </div>

            {site.isPlaceholderWhatsApp && (
              <div
                style={{
                  marginTop: 14,
                  padding: "10px 12px",
                  borderRadius: 12,
                  background: "#FFF8EB",
                  border: "1px solid rgba(198,152,64,0.45)",
                  fontSize: 12,
                  color: "#6B4E1B",
                }}
              >
                <strong>Demo WhatsApp number active:</strong> Replace{" "}
                <code>whatsappNumber</code> in <code>data/site.ts</code> with your real
                WhatsApp number to route orders directly to your phone.
              </div>
            )}

            <pre
              style={{
                marginTop: 14,
                padding: 14,
                borderRadius: 12,
                background: "#F9F6F1",
                border: "1px solid var(--line)",
                fontFamily: "inherit",
                fontSize: 12.5,
                lineHeight: 1.5,
                whiteSpace: "pre-wrap",
                maxHeight: 230,
                overflowY: "auto",
              }}
            >
              {whatsappModalText}
            </pre>

            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <a
                href={buildWhatsAppUrl(whatsappModalText)}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  flex: 1,
                  padding: "12px 16px",
                  borderRadius: 999,
                  background: "#1B8A4B",
                  color: "#FFFFFF",
                  fontWeight: 700,
                  fontSize: 13.5,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                Open WhatsApp <ExternalLink size={14} />
              </a>
              <button
                onClick={copyMsg}
                style={{
                  padding: "12px 16px",
                  borderRadius: 999,
                  border: "1px solid var(--line)",
                  fontWeight: 700,
                  fontSize: 13,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                {copied ? <Check size={14} color="#1B8A4B" /> : <Copy size={14} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          style={{
            position: "fixed",
            bottom: 24,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 100,
            background: "#230A0F",
            color: "#FFFFFF",
            border: "1px solid rgba(229, 195, 119, 0.5)",
            padding: "10px 18px",
            borderRadius: 999,
            fontSize: 13,
            fontWeight: 600,
            boxShadow: "0 16px 36px rgba(0,0,0,0.28)",
          }}
        >
          {toast}
        </div>
      )}
    </>
  );
}
