import { c as createLucideIcon, j as jsxRuntimeExports, a as useCartStore, r as reactExports, B as Badge, b as Button, P as Plus, f as Minus } from "./index-BO_ZlIWz.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
      key: "96xj49"
    }
  ]
];
const Flame = createLucideIcon("flame", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",
      key: "nnexq3"
    }
  ],
  ["path", { d: "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12", key: "mt58a7" }]
];
const Leaf = createLucideIcon("leaf", __iconNode);
function PriceDisplay({
  priceVariant,
  size = "md",
  showVariants = true
}) {
  const textSize = size === "sm" ? "text-xs" : size === "lg" ? "text-lg" : "text-sm";
  const priceSize = size === "sm" ? "text-sm" : size === "lg" ? "text-xl" : "text-base";
  if (priceVariant.kind === "single") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `font-bold text-primary ${priceSize}`, children: [
      "₹",
      priceVariant.price
    ] });
  }
  if (priceVariant.kind === "halfFull") {
    if (!showVariants) {
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `font-bold text-primary ${priceSize}`, children: [
        "₹",
        priceVariant.half
      ] });
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center gap-2 ${textSize}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-medium", children: "Half" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `font-bold text-primary ${priceSize}`, children: [
        "₹",
        priceVariant.half
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "|" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-medium", children: "Full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `font-bold text-primary ${priceSize}`, children: [
        "₹",
        priceVariant.full
      ] })
    ] });
  }
  if (!showVariants) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `font-bold text-primary ${priceSize}`, children: [
      "₹",
      priceVariant.small
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center gap-2 ${textSize}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-medium", children: "Sm" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `font-bold text-primary ${priceSize}`, children: [
      "₹",
      priceVariant.small
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "|" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-medium", children: "Lg" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `font-bold text-primary ${priceSize}`, children: [
      "₹",
      priceVariant.large
    ] })
  ] });
}
function getDefaultSize(item) {
  const { priceVariant } = item;
  if (priceVariant.kind === "halfFull") return "half";
  if (priceVariant.kind === "twoSizes") return "small";
  return "single";
}
function getDisplayPrice(item, selectedSize) {
  const pv = item.priceVariant;
  if (pv.kind === "halfFull")
    return selectedSize === "half" ? pv.half : pv.full;
  if (pv.kind === "twoSizes")
    return selectedSize === "small" ? pv.small : pv.large;
  return pv.price;
}
function MenuItemCard({ item, index }) {
  const { addItem, items, updateQuantity } = useCartStore();
  const [selectedSize, setSelectedSize] = reactExports.useState(
    getDefaultSize(item)
  );
  const cartItem = items.find(
    (i) => i.menuItem.id === item.id && i.size === selectedSize
  );
  const qty = (cartItem == null ? void 0 : cartItem.quantity) ?? 0;
  const hasSizes = item.priceVariant.kind !== "single";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `menu.item.${index}`,
      className: "bg-card rounded-2xl border border-border overflow-hidden transition-smooth hover:-translate-y-0.5 hover:shadow-elevated group",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 w-full gradient-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-start justify-between gap-2 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-1 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `inline-flex items-center justify-center w-4 h-4 rounded border ${item.isVeg ? "border-green-500 text-green-600" : "border-red-500 text-red-600"}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Leaf,
                    {
                      size: 10,
                      className: item.isVeg ? "fill-green-500" : "fill-red-500"
                    }
                  )
                }
              ),
              item.isBestSeller && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "secondary",
                  className: "text-[10px] px-1.5 py-0 h-4 bg-accent/20 text-accent-foreground border-accent/40 font-semibold",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Flame,
                      {
                        size: 8,
                        className: "mr-0.5 text-primary fill-primary"
                      }
                    ),
                    "Trending"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground text-sm leading-tight line-clamp-2 group-hover:text-primary transition-colors", children: item.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 line-clamp-1", children: item.description })
          ] }) }),
          hasSizes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 mb-2", children: [
            item.priceVariant.kind === "halfFull" && ["half", "full"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `menu.size.${s}.${index}`,
                onClick: () => setSelectedSize(s),
                className: `px-2.5 py-0.5 rounded-full text-[11px] font-semibold border transition-smooth ${selectedSize === s ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/50"}`,
                children: s === "half" ? "Half" : "Full"
              },
              s
            )),
            item.priceVariant.kind === "twoSizes" && ["small", "large"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `menu.size.${s}.${index}`,
                onClick: () => setSelectedSize(s),
                className: `px-2.5 py-0.5 rounded-full text-[11px] font-semibold border transition-smooth ${selectedSize === s ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/50"}`,
                children: s === "small" ? "Sm" : "Lg"
              },
              s
            ))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              PriceDisplay,
              {
                priceVariant: {
                  kind: "single",
                  price: getDisplayPrice(item, selectedSize)
                },
                size: "md",
                showVariants: false
              }
            ),
            qty === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                type: "button",
                "data-ocid": `menu.add_button.${index}`,
                onClick: () => addItem(item, selectedSize),
                className: "h-8 px-3 text-xs font-bold rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground transition-smooth",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14, className: "mr-0.5" }),
                  "ADD"
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 bg-primary/10 rounded-xl border border-primary/20 overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": `menu.decrease_button.${index}`,
                  onClick: () => updateQuantity(item.id, selectedSize, qty - 1),
                  className: "w-7 h-8 flex items-center justify-center text-primary hover:bg-primary/20 transition-smooth font-bold",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 14 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-bold text-sm w-4 text-center", children: qty }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": `menu.increase_button.${index}`,
                  onClick: () => addItem(item, selectedSize),
                  className: "w-7 h-8 flex items-center justify-center text-primary hover:bg-primary/20 transition-smooth font-bold",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 })
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  );
}
export {
  Flame as F,
  Leaf as L,
  MenuItemCard as M
};
