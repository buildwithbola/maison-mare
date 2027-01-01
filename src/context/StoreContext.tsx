"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type ThemeMode = "light" | "dark";

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  color: string;
  size: string;
  editionId: string;
  editionLabel: string;
  unitPrice: number;
  qty: number;
}

interface StoreContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  items: CartItem[];
  totalCount: number;
  subtotal: number;
  freeShippingThreshold: number;
  addItem: (item: Omit<CartItem, "key">, options?: { silentOpen?: boolean }) => void;
  updateQty: (key: string, nextQty: number) => void;
  removeItem: (key: string) => void;
  undoRemove: () => void;
  clearCart: () => void;
  isBagOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  undoItem: CartItem | null;
  dismissUndo: () => void;
  savedIds: string[];
  toggleSaved: (productId: string) => void;
  liveAnnouncement: string;
  announce: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);
const CART_STORAGE_KEY = "mare_cart_v1";
const THEME_STORAGE_KEY = "mare_theme_v1";
const SAVED_STORAGE_KEY = "mare_saved_v1";
const FREE_SHIPPING_THRESHOLD = 450;

function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartItem =>
        Boolean(
          entry &&
            typeof entry.key === "string" &&
            typeof entry.productId === "string" &&
            typeof entry.slug === "string" &&
            typeof entry.name === "string" &&
            typeof entry.unitPrice === "number" &&
            Number.isFinite(entry.unitPrice) &&
            typeof entry.qty === "number" &&
            entry.qty >= 1 &&
            entry.qty <= 99
        )
    );
  } catch {
    return [];
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [undoItem, setUndoItem] = useState<CartItem | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  useEffect(() => {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    const activeTheme: ThemeMode = storedTheme === "dark" ? "dark" : "light";
    setTheme(activeTheme);
    document.documentElement.setAttribute("data-theme", activeTheme);

    const storedCart = parseStoredCart(window.localStorage.getItem(CART_STORAGE_KEY));
    setItems(storedCart);

    try {
      const storedSaved = JSON.parse(window.localStorage.getItem(SAVED_STORAGE_KEY) || "[]");
      if (Array.isArray(storedSaved)) {
        setSavedIds(storedSaved.filter((id): id is string => typeof id === "string"));
      }
    } catch {
      setSavedIds([]);
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Safe fallback.
    }
  }, [items, savedIds, hydrated]);

  useEffect(() => {
    if (!undoItem) return;
    const timer = window.setTimeout(() => setUndoItem(null), 5000);
    return () => window.clearTimeout(timer);
  }, [undoItem]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const announce = useCallback((msg: string) => {
    setLiveAnnouncement("");
    window.requestAnimationFrame(() => setLiveAnnouncement(msg));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Safe fallback.
      }
      announce(`Switched to ${next} salon appearance`);
      return next;
    });
  }, [announce]);

  const addItem = useCallback(
    (incoming: Omit<CartItem, "key">, options?: { silentOpen?: boolean }) => {
      const key = `${incoming.productId}::${incoming.color}::${incoming.size}::${incoming.editionId}`;
      setItems((prev) => {
        const existing = prev.find((it) => it.key === key);
        if (existing) {
          return prev.map((it) =>
            it.key === key ? { ...it, qty: Math.min(20, it.qty + incoming.qty) } : it
          );
        }
        return [...prev, { ...incoming, key }];
      });
      if (!options?.silentOpen) {
        setIsBagOpen(true);
      }
      announce(`Added ${incoming.name} (${incoming.size}) to your bag`);
    },
    [announce]
  );

  const updateQty = useCallback(
    (key: string, nextQty: number) => {
      if (nextQty <= 0) {
        setItems((prev) => {
          const target = prev.find((i) => i.key === key) || null;
          if (target) {
            setUndoItem(target);
            announce(`Removed ${target.name} from bag`);
          }
          return prev.filter((i) => i.key !== key);
        });
        return;
      }
      setItems((prev) =>
        prev.map((i) => (i.key === key ? { ...i, qty: Math.min(20, nextQty) } : i))
      );
    },
    [announce]
  );

  const removeItem = useCallback(
    (key: string) => {
      setItems((prev) => {
        const target = prev.find((i) => i.key === key) || null;
        if (target) {
          setUndoItem(target);
          announce(`Removed ${target.name} from bag. Undo available for 5 seconds.`);
        }
        return prev.filter((i) => i.key !== key);
      });
    },
    [announce]
  );

  const undoRemove = useCallback(() => {
    if (!undoItem) return;
    const restored = undoItem;
    setUndoItem(null);
    setItems((prev) => {
      const exists = prev.some((i) => i.key === restored.key);
      if (exists) {
        return prev.map((i) =>
          i.key === restored.key ? { ...i, qty: i.qty + restored.qty } : i
        );
      }
      return [...prev, restored];
    });
    announce(`Restored ${restored.name} to bag`);
  }, [undoItem, announce]);

  const clearCart = useCallback(() => {
    setItems([]);
    announce("Cleared shopping bag");
  }, [announce]);

  const toggleSaved = useCallback(
    (productId: string) => {
      setSavedIds((prev) => {
        const exists = prev.includes(productId);
        announce(exists ? "Removed from wishlist" : "Saved to wishlist");
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [announce]
  );

  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

  return (
    <StoreContext.Provider
      value={{
        theme,
        toggleTheme,
        items,
        totalCount,
        subtotal,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        addItem,
        updateQty,
        removeItem,
        undoRemove,
        clearCart,
        isBagOpen,
        openBag: () => setIsBagOpen(true),
        closeBag: () => setIsBagOpen(false),
        isSearchOpen,
        openSearch: () => setIsSearchOpen(true),
        closeSearch: () => setIsSearchOpen(false),
        undoItem,
        dismissUndo: () => setUndoItem(null),
        savedIds,
        toggleSaved,
        liveAnnouncement,
        announce,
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
