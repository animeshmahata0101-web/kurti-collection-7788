"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { CategoryKey } from "@/data/catalog";
import { site } from "@/data/site";
import { formatINR } from "@/lib/base";

export interface BagItem {
  id: string;
  name: string;
  price: number;
  size: string;
  qty: number;
  img: string;
  note?: string;
}

interface StoreContextValue {
  bag: BagItem[];
  wishlist: string[];
  bagOpen: boolean;
  wishlistOpen: boolean;
  whatsappModalText: string | null;
  activeRackFilter: CategoryKey;
  toast: string | null;
  totalItems: number;
  subtotal: number;
  setBagOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setWhatsappModalText: (text: string | null) => void;
  setActiveRackFilter: (cat: CategoryKey) => void;
  addToBag: (item: Omit<BagItem, "qty">, qty?: number) => void;
  addMultipleToBag: (items: Omit<BagItem, "qty">[], bundleLabel?: string) => void;
  updateQty: (id: string, size: string, delta: number) => void;
  removeFromBag: (id: string, size: string) => void;
  clearBag: () => void;
  toggleWishlist: (id: string, label?: string) => void;
  isWishlisted: (id: string) => boolean;
  showToast: (msg: string) => void;
  jumpToMood: (cat: CategoryKey) => void;
  buildWhatsAppUrl: (text: string) => string;
  triggerWhatsAppOrder: (customName?: string, customCity?: string, customNote?: string) => void;
  triggerSingleWhatsApp: (itemName: string, price: number, size?: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const BAG_KEY = "kc7788_bag_v1";
const WISH_KEY = "kc7788_wish_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<BagItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [whatsappModalText, setWhatsappModalText] = useState<string | null>(null);
  const [activeRackFilter, setActiveRackFilter] = useState<CategoryKey>("all");
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedBag = localStorage.getItem(BAG_KEY);
      if (savedBag) setBag(JSON.parse(savedBag));
      const savedWish = localStorage.getItem(WISH_KEY);
      if (savedWish) setWishlist(JSON.parse(savedWish));
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(BAG_KEY, JSON.stringify(bag));
    } catch {
      // ignore
    }
  }, [bag]);

  useEffect(() => {
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  const showToast = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const addToBag = (item: Omit<BagItem, "qty">, qty = 1) => {
    setBag((prev) => {
      const idx = prev.findIndex((x) => x.id === item.id && x.size === item.size);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [...prev, { ...item, qty }];
    });
    showToast(`Added ${item.name} (${item.size}) to bag`);
  };

  const addMultipleToBag = (items: Omit<BagItem, "qty">[], bundleLabel?: string) => {
    setBag((prev) => {
      const next = [...prev];
      for (const item of items) {
        const idx = next.findIndex((x) => x.id === item.id && x.size === item.size);
        if (idx >= 0) {
          next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        } else {
          next.push({ ...item, qty: 1 });
        }
      }
      return next;
    });
    showToast(bundleLabel ? `Added ${bundleLabel} to bag` : `Added ${items.length} pieces to bag`);
  };

  const updateQty = (id: string, size: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((x) => (x.id === id && x.size === size ? { ...x, qty: x.qty + delta } : x))
        .filter((x) => x.qty > 0)
    );
  };

  const removeFromBag = (id: string, size: string) => {
    setBag((prev) => prev.filter((x) => !(x.id === id && x.size === size)));
  };

  const clearBag = () => setBag([]);

  const toggleWishlist = (id: string, label?: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      showToast(exists ? `Removed from wishlist` : `Saved ${label || "item"} to wishlist`);
      return next;
    });
  };

  const isWishlisted = (id: string) => wishlist.includes(id);

  const jumpToMood = (cat: CategoryKey) => {
    setActiveRackFilter(cat);
    const el = document.getElementById("rack");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const totalItems = useMemo(() => bag.reduce((s, x) => s + x.qty, 0), [bag]);
  const subtotal = useMemo(() => bag.reduce((s, x) => s + x.price * x.qty, 0), [bag]);

  const buildWhatsAppUrl = (text: string) => {
    const num = site.whatsappNumber.replace(/[^0-9]/g, "");
    return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
  };

  const triggerWhatsAppOrder = (customName?: string, customCity?: string, customNote?: string) => {
    if (bag.length === 0) {
      const greeting = `Hi ${site.name} (${site.handle}), I would like to see your latest Chikankari kurti collection and sizing details!`;
      setWhatsappModalText(greeting);
      return;
    }
    const lines = bag.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} — Size ${item.size} × ${item.qty} = ${formatINR(item.price * item.qty)}`
    );
    const msg = [
      `Hello ${site.name} (${site.handle})!`,
      `I would like to place an order:`,
      "",
      ...lines,
      "",
      `Total: ${formatINR(subtotal)}`,
      customName ? `Name: ${customName}` : "",
      customCity ? `City: ${customCity}` : "",
      customNote ? `Note: ${customNote}` : "",
      "",
      `Please confirm availability & dispatch details.`,
    ]
      .filter(Boolean)
      .join("\n");

    setWhatsappModalText(msg);
  };

  const triggerSingleWhatsApp = (itemName: string, price: number, size = "38") => {
    const msg = [
      `Hello ${site.name} (${site.handle})!`,
      `I'm interested in: ${itemName}`,
      `Price: ${formatINR(price)} | Preferred Size: ${size}`,
      `Please share availability & delivery timeline.`,
    ].join("\n");
    setWhatsappModalText(msg);
  };

  return (
    <StoreContext.Provider
      value={{
        bag,
        wishlist,
        bagOpen,
        wishlistOpen,
        whatsappModalText,
        activeRackFilter,
        toast,
        totalItems,
        subtotal,
        setBagOpen,
        setWishlistOpen,
        setWhatsappModalText,
        setActiveRackFilter,
        addToBag,
        addMultipleToBag,
        updateQty,
        removeFromBag,
        clearBag,
        toggleWishlist,
        isWishlisted,
        showToast,
        jumpToMood,
        buildWhatsAppUrl,
        triggerWhatsAppOrder,
        triggerSingleWhatsApp,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
