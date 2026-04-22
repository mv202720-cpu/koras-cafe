import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Flame, Leaf, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useCartStore } from "../store/cartStore";
import type { CartItem, MenuItem } from "../types";
import { PriceDisplay } from "./PriceDisplay";

interface MenuItemCardProps {
  item: MenuItem;
  index: number;
}

function getDefaultSize(item: MenuItem): CartItem["size"] {
  const { priceVariant } = item;
  if (priceVariant.kind === "halfFull") return "half";
  if (priceVariant.kind === "twoSizes") return "small";
  return "single";
}

function getDisplayPrice(
  item: MenuItem,
  selectedSize: CartItem["size"],
): number {
  const pv = item.priceVariant;
  if (pv.kind === "halfFull")
    return selectedSize === "half" ? pv.half : pv.full;
  if (pv.kind === "twoSizes")
    return selectedSize === "small" ? pv.small : pv.large;
  return pv.price;
}

export function MenuItemCard({ item, index }: MenuItemCardProps) {
  const { addItem, items, updateQuantity } = useCartStore();
  const [selectedSize, setSelectedSize] = useState<CartItem["size"]>(
    getDefaultSize(item),
  );

  const cartItem = items.find(
    (i) => i.menuItem.id === item.id && i.size === selectedSize,
  );
  const qty = cartItem?.quantity ?? 0;
  const hasSizes = item.priceVariant.kind !== "single";

  return (
    <div
      data-ocid={`menu.item.${index}`}
      className="bg-card rounded-2xl border border-border overflow-hidden transition-smooth hover:-translate-y-0.5 hover:shadow-elevated group"
    >
      <div className="h-1 w-full gradient-primary" />
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-1 flex-wrap">
              <span
                className={`inline-flex items-center justify-center w-4 h-4 rounded border ${
                  item.isVeg
                    ? "border-green-500 text-green-600"
                    : "border-red-500 text-red-600"
                }`}
              >
                <Leaf
                  size={10}
                  className={item.isVeg ? "fill-green-500" : "fill-red-500"}
                />
              </span>
              {item.isBestSeller && (
                <Badge
                  variant="secondary"
                  className="text-[10px] px-1.5 py-0 h-4 bg-accent/20 text-accent-foreground border-accent/40 font-semibold"
                >
                  <Flame
                    size={8}
                    className="mr-0.5 text-primary fill-primary"
                  />
                  Trending
                </Badge>
              )}
            </div>
            <h3 className="font-semibold text-foreground text-sm leading-tight line-clamp-2 group-hover:text-primary transition-colors">
              {item.name}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
              {item.description}
            </p>
          </div>
        </div>

        {hasSizes && (
          <div className="flex gap-1 mb-2">
            {item.priceVariant.kind === "halfFull" &&
              (["half", "full"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  data-ocid={`menu.size.${s}.${index}`}
                  onClick={() => setSelectedSize(s)}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border transition-smooth ${
                    selectedSize === s
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  {s === "half" ? "Half" : "Full"}
                </button>
              ))}
            {item.priceVariant.kind === "twoSizes" &&
              (["small", "large"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  data-ocid={`menu.size.${s}.${index}`}
                  onClick={() => setSelectedSize(s)}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border transition-smooth ${
                    selectedSize === s
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  {s === "small" ? "Sm" : "Lg"}
                </button>
              ))}
          </div>
        )}

        <div className="flex items-center justify-between mt-2">
          <PriceDisplay
            priceVariant={{
              kind: "single",
              price: getDisplayPrice(item, selectedSize),
            }}
            size="md"
            showVariants={false}
          />
          {qty === 0 ? (
            <Button
              size="sm"
              type="button"
              data-ocid={`menu.add_button.${index}`}
              onClick={() => addItem(item, selectedSize)}
              className="h-8 px-3 text-xs font-bold rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground transition-smooth"
            >
              <Plus size={14} className="mr-0.5" />
              ADD
            </Button>
          ) : (
            <div className="flex items-center gap-1 bg-primary/10 rounded-xl border border-primary/20 overflow-hidden">
              <button
                type="button"
                data-ocid={`menu.decrease_button.${index}`}
                onClick={() => updateQuantity(item.id, selectedSize, qty - 1)}
                className="w-7 h-8 flex items-center justify-center text-primary hover:bg-primary/20 transition-smooth font-bold"
              >
                <Minus size={14} />
              </button>
              <span className="text-primary font-bold text-sm w-4 text-center">
                {qty}
              </span>
              <button
                type="button"
                data-ocid={`menu.increase_button.${index}`}
                onClick={() => addItem(item, selectedSize)}
                className="w-7 h-8 flex items-center justify-center text-primary hover:bg-primary/20 transition-smooth font-bold"
              >
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
