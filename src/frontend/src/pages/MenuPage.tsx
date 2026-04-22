import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  Flame,
  Leaf,
  Minus,
  Plus,
  Search,
  ShoppingCart,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CategoryFilter } from "../components/CategoryFilter";
import { MenuItemCard } from "../components/MenuItemCard";
import { menuData } from "../data/menuData";
import { useCartStore } from "../store/cartStore";
import type { CartItem, Category, MenuItem } from "../types";

// ── Helpers ────────────────────────────────────────────────────────────────

function getDefaultSize(item: MenuItem): CartItem["size"] {
  if (item.priceVariant.kind === "halfFull") return "half";
  if (item.priceVariant.kind === "twoSizes") return "small";
  return "single";
}

function getPriceForSize(item: MenuItem, size: CartItem["size"]): number {
  const pv = item.priceVariant;
  if (pv.kind === "halfFull") return size === "half" ? pv.half : pv.full;
  if (pv.kind === "twoSizes") return size === "small" ? pv.small : pv.large;
  return pv.price;
}

const CATEGORY_EMOJI: Record<string, string> = {
  Momos: "🥟",
  Burger: "🍔",
  Pizza: "🍕",
  Shakes: "🥤",
  Others: "🍜",
};

// ── Skeleton Card ──────────────────────────────────────────────────────────

function SkeletonCard() {
  return (
    <div className="bg-card rounded-2xl border border-border overflow-hidden">
      <div className="h-1 w-full bg-muted" />
      <div className="p-4 space-y-3">
        <Skeleton className="h-3 w-16 rounded-full" />
        <Skeleton className="h-4 w-3/4 rounded-lg" />
        <Skeleton className="h-3 w-1/2 rounded-lg" />
        <div className="flex justify-between items-center pt-1">
          <Skeleton className="h-5 w-16 rounded-lg" />
          <Skeleton className="h-8 w-16 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

// ── Detail Modal ───────────────────────────────────────────────────────────

interface DetailModalProps {
  item: MenuItem;
  onClose: () => void;
}

function DetailModal({ item, onClose }: DetailModalProps) {
  const { addItem, items, updateQuantity } = useCartStore();
  const [size, setSize] = useState<CartItem["size"]>(getDefaultSize(item));
  const [instructions, setInstructions] = useState("");
  const hasSizes = item.priceVariant.kind !== "single";

  const cartItem = items.find(
    (i) => i.menuItem.id === item.id && i.size === size,
  );
  const qty = cartItem?.quantity ?? 0;
  const price = getPriceForSize(item, size);

  const sheetRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    sheetRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const emoji = CATEGORY_EMOJI[item.category] ?? "🍽️";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      aria-modal="true"
      aria-label={`Item details for ${item.name}`}
      data-ocid="menu.dialog"
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Sheet content */}
      <motion.div
        ref={sheetRef}
        tabIndex={-1}
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 48 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        className="relative z-10 bg-card rounded-t-3xl sm:rounded-3xl w-full max-w-md shadow-elevated outline-none overflow-hidden"
      >
        <div className="h-1.5 gradient-primary" />

        {/* Visual banner */}
        <div className="h-36 gradient-subtle flex items-center justify-center text-7xl select-none">
          {emoji}
        </div>

        {/* Close button */}
        <button
          type="button"
          data-ocid="menu.close_button"
          onClick={onClose}
          aria-label="Close item details"
          className="absolute top-10 right-4 w-8 h-8 rounded-full bg-card/80 backdrop-blur-sm border border-border flex items-center justify-center hover:bg-muted transition-smooth"
        >
          <X size={16} />
        </button>

        <div className="p-5 space-y-4">
          {/* Header */}
          <div className="flex items-start gap-2">
            <span
              className={`mt-1 inline-flex items-center justify-center w-4 h-4 rounded border flex-shrink-0 ${item.isVeg ? "border-green-500" : "border-red-500"}`}
            >
              <Leaf
                size={10}
                className={
                  item.isVeg
                    ? "fill-green-500 text-green-500"
                    : "fill-red-500 text-red-500"
                }
              />
            </span>
            <div className="flex-1 min-w-0">
              <h2 className="font-display font-bold text-lg leading-snug text-foreground">
                {item.name}
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                {item.description}
              </p>
            </div>
            {item.isBestSeller && (
              <Badge className="flex-shrink-0 ml-1 bg-accent/20 text-accent-foreground border-accent/40 text-[10px] font-semibold">
                <Flame size={9} className="mr-0.5 text-primary fill-primary" />
                Trending
              </Badge>
            )}
          </div>

          {/* Size selector */}
          {hasSizes && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
                Choose Size
              </p>
              <div className="flex gap-2">
                {item.priceVariant.kind === "halfFull" &&
                  (["half", "full"] as const).map((s) => {
                    const pv = item.priceVariant as {
                      kind: "halfFull";
                      half: number;
                      full: number;
                    };
                    return (
                      <button
                        key={s}
                        type="button"
                        data-ocid={`menu.modal.size.${s}`}
                        onClick={() => setSize(s)}
                        className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-smooth ${
                          size === s
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-background border-border text-foreground hover:border-primary/50"
                        }`}
                      >
                        {s === "half" ? "Half" : "Full"}
                        <span className="block text-xs font-normal opacity-75 mt-0.5">
                          ₹{s === "half" ? pv.half : pv.full}
                        </span>
                      </button>
                    );
                  })}
                {item.priceVariant.kind === "twoSizes" &&
                  (["small", "large"] as const).map((s) => {
                    const pv = item.priceVariant as {
                      kind: "twoSizes";
                      small: number;
                      large: number;
                    };
                    return (
                      <button
                        key={s}
                        type="button"
                        data-ocid={`menu.modal.size.${s}`}
                        onClick={() => setSize(s)}
                        className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-smooth ${
                          size === s
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-background border-border text-foreground hover:border-primary/50"
                        }`}
                      >
                        {s === "small" ? "Small" : "Large"}
                        <span className="block text-xs font-normal opacity-75 mt-0.5">
                          ₹{s === "small" ? pv.small : pv.large}
                        </span>
                      </button>
                    );
                  })}
              </div>
            </div>
          )}

          {/* Quantity stepper */}
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Quantity
            </p>
            <div className="flex items-center bg-primary/10 rounded-xl border border-primary/20 overflow-hidden">
              <button
                type="button"
                data-ocid="menu.modal.decrease_button"
                onClick={() => updateQuantity(item.id, size, qty - 1)}
                disabled={qty === 0}
                className="w-9 h-9 flex items-center justify-center text-primary hover:bg-primary/20 transition-smooth font-bold disabled:opacity-40"
              >
                <Minus size={15} />
              </button>
              <span className="text-primary font-bold text-base w-7 text-center">
                {qty}
              </span>
              <button
                type="button"
                data-ocid="menu.modal.increase_button"
                onClick={() => addItem(item, size)}
                className="w-9 h-9 flex items-center justify-center text-primary hover:bg-primary/20 transition-smooth font-bold"
              >
                <Plus size={15} />
              </button>
            </div>
          </div>

          {/* Special instructions */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
              Special Instructions
            </p>
            <Textarea
              data-ocid="menu.modal.instructions"
              placeholder="e.g. extra spicy, less salt…"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              className="resize-none h-16 text-sm rounded-xl border-input focus:border-primary/50"
            />
          </div>

          {/* Add to cart CTA */}
          <Button
            type="button"
            data-ocid="menu.modal.add_button"
            onClick={() => {
              addItem(item, size);
              onClose();
            }}
            className="w-full h-12 text-sm font-bold rounded-2xl gradient-primary text-primary-foreground hover:opacity-90 transition-smooth shadow-subtle"
          >
            <ShoppingCart size={16} className="mr-2" />
            Add to Cart — ₹{price}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────

const VALID_CATEGORIES: Category[] = [
  "All",
  "Momos",
  "Burger",
  "Pizza",
  "Shakes",
  "Others",
];

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);

  // Hydrate category from URL on mount + simulate skeleton delay
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get("category");
    if (catParam) {
      const normalized = (catParam.charAt(0).toUpperCase() +
        catParam.slice(1).toLowerCase()) as Category;
      if (VALID_CATEGORIES.includes(normalized)) {
        setSelectedCategory(normalized);
      }
    }
    const t = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  // Sync URL when category changes
  const handleCategoryChange = useCallback((cat: Category) => {
    setSelectedCategory(cat);
    const url = new URL(window.location.href);
    if (cat === "All") url.searchParams.delete("category");
    else url.searchParams.set("category", cat.toLowerCase());
    window.history.replaceState({}, "", url.toString());
  }, []);

  const filtered = useMemo(() => {
    const base =
      selectedCategory === "All"
        ? menuData
        : menuData.filter((i) => i.category === selectedCategory);
    if (!search.trim()) return base;
    const q = search.toLowerCase();
    return base.filter((i) => i.name.toLowerCase().includes(q));
  }, [selectedCategory, search]);

  const itemCount = useCartStore((s) => s.getItemCount());

  return (
    <div className="min-h-screen bg-background pb-28" data-ocid="menu.page">
      {/* Hero strip */}
      <div className="gradient-subtle border-b border-border py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground">
            🍽️ Full Menu
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {menuData.length} delicious items — fresh, healthy, made with love
          </p>
        </div>
      </div>

      {/* Sticky filter bar */}
      <div className="sticky top-0 z-30 bg-background/95 backdrop-blur-md border-b border-border py-3 px-4 shadow-subtle">
        <div className="max-w-6xl mx-auto space-y-3">
          {/* Search input */}
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
            <Input
              data-ocid="menu.search_input"
              type="search"
              placeholder="Search momos, burgers, pizza…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-9 h-10 rounded-xl bg-card border-input text-sm focus:border-primary/50"
            />
            {search && (
              <button
                type="button"
                data-ocid="menu.search_clear"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Category chips */}
          <CategoryFilter
            selected={selectedCategory}
            onSelect={handleCategoryChange}
          />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 pt-4">
        {/* Count + cart badge row */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-muted-foreground">
            {isLoading ? (
              <Skeleton className="inline-block h-4 w-28 rounded" />
            ) : (
              <>
                Showing{" "}
                <span className="font-semibold text-foreground">
                  {filtered.length}
                </span>{" "}
                items
              </>
            )}
          </p>
          <AnimatePresence>
            {itemCount > 0 && (
              <motion.div
                key="cart-badge"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
              >
                <Badge
                  data-ocid="menu.cart_badge"
                  className="bg-primary text-primary-foreground text-xs px-2.5 py-0.5 cursor-pointer"
                  onClick={() => window.location.assign("/cart")}
                >
                  <ShoppingCart size={11} className="mr-1" />
                  {itemCount} in cart
                </Badge>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Skeleton grid */}
        {isLoading && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {(["a", "b", "c", "d", "e", "f", "g", "h"] as const).map((id) => (
              <SkeletonCard key={`sk-${id}`} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && filtered.length === 0 && (
          <motion.div
            data-ocid="menu.empty_state"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <span className="text-6xl mb-4 select-none">🔍</span>
            <h3 className="font-display font-bold text-xl text-foreground mb-2">
              No items found
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              Try a different search term or browse another category
            </p>
            <Button
              type="button"
              data-ocid="menu.clear_search_button"
              variant="outline"
              onClick={() => {
                setSearch("");
                handleCategoryChange("All");
              }}
              className="rounded-full border-border hover:border-primary/50 hover:bg-secondary transition-smooth"
            >
              <X size={14} className="mr-2" />
              Clear Search
            </Button>
          </motion.div>
        )}

        {/* Menu grid */}
        {!isLoading && filtered.length > 0 && (
          <motion.div
            layout
            data-ocid="menu.list"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.2,
                    delay: Math.min(idx * 0.025, 0.3),
                  }}
                  className="cursor-pointer"
                  onClick={() => setActiveItem(item)}
                >
                  <MenuItemCard item={item} index={idx + 1} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {activeItem && (
          <DetailModal item={activeItem} onClose={() => setActiveItem(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
