import { u as useNavigate, a as useCartStore, r as reactExports, j as jsxRuntimeExports, b as Button, e as ShoppingCart, B as Badge, g as cartItemPrice, s as sizeLabel, f as Minus, P as Plus, T as Trash2, h as Tag, i as Separator, k as ue } from "./index-BO_ZlIWz.js";
import { I as Input } from "./input-By7iz7L1.js";
import { M as MenuItemCard } from "./MenuItemCard-X4Hx5fSI.js";
import { u as useValidateCoupon, C as CircleCheckBig } from "./useOrders-DiG9KQlg.js";
import { L as LoaderCircle } from "./loader-circle-ze6zZqMF.js";
const SUGGESTED_ITEMS = [
  {
    id: 35,
    name: "Cold Coffee",
    category: "Shakes",
    priceVariant: { kind: "single", price: 80 },
    description: "Chilled coffee shake",
    isVeg: true,
    isBestSeller: true
  },
  {
    id: 44,
    name: "French Fries",
    category: "Others",
    priceVariant: { kind: "twoSizes", small: 60, large: 90 },
    description: "Golden crispy fries",
    isVeg: true,
    isBestSeller: true
  }
];
function buildWhatsAppMessage(items, total, couponCode, discount) {
  const lines = items.map((item) => {
    const label = sizeLabel(item.size);
    return `• ${item.menuItem.name}${label ? ` (${label})` : ""} x${item.quantity} = ₹${cartItemPrice(item) * item.quantity}`;
  }).join("\n");
  let msg = `Hi Koras Cafe! I want to order:

${lines}`;
  if (couponCode && discount > 0) {
    msg += `

Coupon: ${couponCode} (-₹${discount})`;
  }
  msg += `

Total: ₹${total}`;
  return msg;
}
function CartPage() {
  const navigate = useNavigate();
  const {
    items,
    couponCode,
    discount,
    getSubtotal,
    getTotal,
    updateQuantity,
    removeItem,
    clearCart,
    setCoupon,
    removeCoupon
  } = useCartStore();
  const [couponInput, setCouponInput] = reactExports.useState("");
  const validateCoupon = useValidateCoupon();
  const handleApplyCoupon = () => {
    if (!couponInput.trim()) return;
    validateCoupon.mutate(couponInput.trim().toUpperCase(), {
      onSuccess: (data) => {
        setCoupon(couponInput.trim().toUpperCase(), data.discount);
        ue.success(`🎉 Coupon applied! You saved ₹${data.discount}`);
        setCouponInput("");
      },
      onError: (err) => {
        ue.error(err instanceof Error ? err.message : "Invalid coupon code");
      }
    });
  };
  const handleWhatsApp = () => {
    const msg = buildWhatsAppMessage(items, getTotal(), couponCode, discount);
    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/919876543210?text=${encoded}`, "_blank");
  };
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "cart.empty_state",
        className: "max-w-lg mx-auto px-4 py-20 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-7xl mb-4 animate-bounce", children: "🛒" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold text-foreground font-display mb-2", children: "Your cart is empty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "Looks like you haven't added anything yet. Let's fix that!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              "data-ocid": "cart.browse_menu_button",
              className: "bg-primary text-primary-foreground rounded-xl font-bold px-8 h-11 shadow-elevated transition-smooth hover:opacity-90",
              onClick: () => void navigate({ to: "/menu" }),
              children: "Browse Menu 🍽️"
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 py-6 pb-28 md:pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-bold text-foreground font-display flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 22, className: "text-primary" }),
        "Your Cart",
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-primary/10 text-primary border-0 font-bold ml-1", children: [
          items.length,
          " ",
          items.length === 1 ? "item" : "items"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          "data-ocid": "cart.clear_button",
          onClick: clearCart,
          className: "text-sm text-destructive hover:underline font-medium transition-smooth",
          children: "Clear all"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 mb-5", "data-ocid": "cart.list", children: items.map((item, i) => {
      const price = cartItemPrice(item);
      const label = sizeLabel(item.size);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": `cart.item.${i + 1}`,
          className: "bg-card rounded-2xl border border-border p-4 flex items-center gap-3 shadow-subtle transition-smooth hover:shadow-elevated",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `w-3 h-3 rounded-sm border-2 flex-shrink-0 ${item.menuItem.isVeg ? "border-green-600" : "border-red-500"}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `block w-1.5 h-1.5 rounded-full m-auto mt-0.5 ${item.menuItem.isVeg ? "bg-green-600" : "bg-red-500"}`
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm leading-tight truncate", children: item.menuItem.name }),
              label && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-primary text-sm mt-0.5", children: [
                "₹",
                price
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 bg-muted rounded-xl p-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": `cart.decrease.${i + 1}`,
                  onClick: () => updateQuantity(
                    item.menuItem.id,
                    item.size,
                    item.quantity - 1
                  ),
                  className: "w-7 h-7 rounded-lg bg-card flex items-center justify-center text-foreground hover:bg-primary/10 hover:text-primary transition-smooth",
                  "aria-label": "Decrease quantity",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 12 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 text-center font-bold text-foreground text-sm", children: item.quantity }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": `cart.increase.${i + 1}`,
                  onClick: () => updateQuantity(
                    item.menuItem.id,
                    item.size,
                    item.quantity + 1
                  ),
                  className: "w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-primary-foreground hover:opacity-90 transition-smooth",
                  "aria-label": "Increase quantity",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 12 })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-foreground text-sm w-12 text-right", children: [
              "₹",
              price * item.quantity
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `cart.delete_button.${i + 1}`,
                onClick: () => removeItem(item.menuItem.id, item.size),
                className: "w-8 h-8 rounded-xl flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth flex-shrink-0",
                "aria-label": `Remove ${item.menuItem.name}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15 })
              }
            )
          ]
        },
        `${item.menuItem.id}-${item.size}`
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border p-4 mb-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-bold text-foreground text-sm flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { size: 15, className: "text-primary" }),
        "Apply Coupon"
      ] }),
      couponCode ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-green-50 border border-green-200 rounded-xl px-3 py-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 15, className: "text-green-600 flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-green-700", children: [
            couponCode,
            " applied · You saved ₹",
            discount,
            "!"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": "cart.remove_coupon_button",
            onClick: () => removeCoupon(),
            className: "text-xs text-muted-foreground hover:text-destructive transition-smooth ml-2",
            children: "Remove"
          }
        )
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            "data-ocid": "cart.coupon_input",
            type: "text",
            placeholder: "Try FLAT50",
            value: couponInput,
            onChange: (e) => setCouponInput(e.target.value.toUpperCase()),
            onKeyDown: (e) => e.key === "Enter" && handleApplyCoupon(),
            className: "rounded-xl border-border bg-background flex-1 h-10 text-sm font-mono tracking-widest"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            "data-ocid": "cart.apply_coupon_button",
            onClick: handleApplyCoupon,
            disabled: validateCoupon.isPending || !couponInput.trim(),
            variant: "outline",
            className: "rounded-xl border-primary text-primary hover:bg-primary/10 h-10 font-semibold px-4 min-w-[72px]",
            children: validateCoupon.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "animate-spin" }) : "Apply"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
        "💡 Use code ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-primary", children: "FLAT50" }),
        " for ₹50 off your order"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border p-5 space-y-3 shadow-subtle", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-bold text-foreground text-base", children: "🧾 Order Summary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "₹",
          getSubtotal()
        ] })
      ] }),
      couponCode && discount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm font-medium", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-green-600", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-green-100 text-green-700 border-green-200 text-[10px] px-1.5", children: "DISCOUNT" }),
          "Coupon (",
          couponCode,
          ")"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-green-600 font-bold", children: [
          "-₹",
          discount
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Delivery" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-600 font-medium", children: "FREE" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-bold text-foreground text-lg", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Grand Total" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary", children: [
          "₹",
          getTotal()
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          "data-ocid": "cart.checkout_button",
          className: "w-full bg-primary text-primary-foreground font-bold rounded-xl h-12 text-base shadow-elevated transition-smooth hover:opacity-90 mt-1",
          onClick: () => void navigate({ to: "/checkout" }),
          children: "Proceed to Checkout →"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "data-ocid": "cart.whatsapp_button",
          onClick: handleWhatsApp,
          className: "w-full flex items-center justify-center gap-2 bg-[#25D366]/10 border border-[#25D366]/30 text-[#128C7E] font-semibold rounded-xl h-11 text-sm hover:bg-[#25D366]/20 transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "svg",
              {
                viewBox: "0 0 24 24",
                fill: "currentColor",
                className: "w-5 h-5 text-[#25D366]",
                "aria-hidden": "true",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" })
              }
            ),
            "Order via WhatsApp"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-bold text-foreground text-lg font-display mb-4", children: "You might also like 😋" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: SUGGESTED_ITEMS.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItemCard, { item, index: 100 + i }, item.id)) })
    ] })
  ] });
}
export {
  CartPage as default
};
