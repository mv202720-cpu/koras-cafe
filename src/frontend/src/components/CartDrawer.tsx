import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useNavigate } from "@tanstack/react-router";
import { Minus, Plus, ShoppingCart, Tag, Trash2, X } from "lucide-react";
import { useCartStore } from "../store/cartStore";
import { cartItemPrice, sizeLabel } from "../types";

export function CartDrawer() {
  const navigate = useNavigate();
  const {
    items,
    isDrawerOpen,
    setDrawerOpen,
    removeItem,
    updateQuantity,
    couponCode,
    discount,
    getSubtotal,
    getTotal,
  } = useCartStore();

  const subtotal = getSubtotal();
  const total = getTotal();

  return (
    <Sheet open={isDrawerOpen} onOpenChange={setDrawerOpen}>
      <SheetContent
        data-ocid="cart.dialog"
        className="w-full sm:max-w-md flex flex-col p-0 bg-background"
        side="right"
      >
        <SheetHeader className="px-5 py-4 border-b border-border bg-card">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-2 text-foreground font-bold">
              <ShoppingCart size={20} className="text-primary" />
              Your Cart
              {items.length > 0 && (
                <Badge className="bg-primary text-primary-foreground text-xs">
                  {items.reduce((s, i) => s + i.quantity, 0)} items
                </Badge>
              )}
            </SheetTitle>
            <button
              data-ocid="cart.close_button"
              onClick={() => setDrawerOpen(false)}
              type="button"
              className="p-1.5 rounded-lg hover:bg-muted transition-smooth"
            >
              <X size={18} className="text-muted-foreground" />
            </button>
          </div>
        </SheetHeader>

        {items.length === 0 ? (
          <div
            data-ocid="cart.empty_state"
            className="flex-1 flex flex-col items-center justify-center gap-4 p-8 text-center"
          >
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center text-4xl">
              🛒
            </div>
            <div>
              <p className="font-bold text-foreground text-lg">
                Your cart is empty
              </p>
              <p className="text-muted-foreground text-sm mt-1">
                Add items from our menu to get started!
              </p>
            </div>
            <Button
              data-ocid="cart.browse_menu_button"
              onClick={() => {
                setDrawerOpen(false);
                void navigate({ to: "/menu" });
              }}
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl"
            >
              Browse Menu
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.map((item, idx) => {
                const price = cartItemPrice(item);
                const label = sizeLabel(item.size);
                return (
                  <div
                    key={`${item.menuItem.id}-${item.size}`}
                    data-ocid={`cart.item.${idx + 1}`}
                    className="flex items-center gap-3 bg-card rounded-xl p-3 border border-border"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-foreground line-clamp-1">
                        {item.menuItem.name}
                      </p>
                      {label && (
                        <p className="text-xs text-muted-foreground">{label}</p>
                      )}
                      <p className="text-sm font-bold text-primary mt-0.5">
                        ₹{price * item.quantity}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        data-ocid={`cart.decrease.${idx + 1}`}
                        onClick={() =>
                          updateQuantity(
                            item.menuItem.id,
                            item.size,
                            item.quantity - 1,
                          )
                        }
                        className="w-7 h-7 rounded-full bg-muted flex items-center justify-center hover:bg-primary/10 transition-smooth"
                      >
                        <Minus size={12} className="text-foreground" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold text-foreground">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        data-ocid={`cart.increase.${idx + 1}`}
                        onClick={() =>
                          updateQuantity(
                            item.menuItem.id,
                            item.size,
                            item.quantity + 1,
                          )
                        }
                        className="w-7 h-7 rounded-full bg-primary flex items-center justify-center hover:bg-primary/90 transition-smooth"
                      >
                        <Plus size={12} className="text-primary-foreground" />
                      </button>
                    </div>
                    <button
                      type="button"
                      data-ocid={`cart.delete_button.${idx + 1}`}
                      onClick={() => removeItem(item.menuItem.id, item.size)}
                      className="p-1.5 hover:bg-destructive/10 rounded-lg transition-smooth"
                    >
                      <Trash2 size={14} className="text-destructive" />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-border p-4 bg-card space-y-3">
              {couponCode && (
                <div className="flex items-center gap-2 bg-accent/20 rounded-xl px-3 py-2 border border-accent/30">
                  <Tag size={14} className="text-primary" />
                  <span className="text-sm font-semibold text-foreground flex-1">
                    {couponCode} applied
                  </span>
                  <span className="text-sm font-bold text-green-600">
                    -₹{discount}
                  </span>
                </div>
              )}
              <div className="space-y-1 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-foreground text-base">
                <span>Total</span>
                <span className="text-primary">₹{total}</span>
              </div>
              <Button
                data-ocid="cart.checkout_button"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold rounded-xl h-12 text-base"
                onClick={() => {
                  setDrawerOpen(false);
                  void navigate({ to: "/checkout" });
                }}
              >
                Proceed to Checkout · ₹{total}
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
