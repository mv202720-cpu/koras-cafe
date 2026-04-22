import { c as createLucideIcon, u as useNavigate, a as useCartStore, r as reactExports, j as jsxRuntimeExports, b as Button, h as Tag, s as sizeLabel, g as cartItemPrice, i as Separator, B as Badge, k as ue } from "./index-BO_ZlIWz.js";
import { I as Input } from "./input-By7iz7L1.js";
import { L as Label } from "./label-yALAPCT-.js";
import { T as Textarea } from "./textarea-D5rp_2mx.js";
import { a as usePlaceOrder, u as useValidateCoupon, C as CircleCheckBig } from "./useOrders-DiG9KQlg.js";
import { T as Truck } from "./truck-DaUnVvZW.js";
import { L as LoaderCircle } from "./loader-circle-ze6zZqMF.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode);
const PAYMENT_OPTIONS = [
  {
    id: "COD",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { size: 18 }),
    label: "Cash on Delivery",
    description: "Pay at delivery. No advance needed."
  },
  {
    id: "UPI",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 18 }),
    label: "UPI Payment",
    description: "Pay online via UPI"
  }
];
function validatePhone(phone) {
  return /^[6-9]\d{9}$/.test(phone.replace(/\s+/g, ""));
}
function CheckoutPage() {
  const navigate = useNavigate();
  const {
    items,
    couponCode,
    discount,
    getSubtotal,
    getTotal,
    setCoupon,
    removeCoupon,
    clearCart
  } = useCartStore();
  const [form, setForm] = reactExports.useState({ name: "", phone: "", address: "" });
  const [errors, setErrors] = reactExports.useState({ name: "", phone: "", address: "" });
  const [payment, setPayment] = reactExports.useState("COD");
  const [couponInput, setCouponInput] = reactExports.useState("");
  const [apiError, setApiError] = reactExports.useState("");
  const placeOrder = usePlaceOrder();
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
  const handleCopyUPI = () => {
    void navigator.clipboard.writeText("koras@upi");
    ue.success("UPI ID copied!");
  };
  const validate = () => {
    const newErrors = { name: "", phone: "", address: "" };
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!validatePhone(form.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number";
    }
    if (!form.address.trim())
      newErrors.address = "Delivery address is required";
    setErrors(newErrors);
    return !newErrors.name && !newErrors.phone && !newErrors.address;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setApiError("");
    if (!validate()) return;
    placeOrder.mutate(
      {
        customerName: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        items,
        paymentMethod: payment,
        couponCode: couponCode || null
      },
      {
        onSuccess: (data) => {
          clearCart();
          ue.success("Order placed successfully! 🎉");
          void navigate({
            to: "/order-tracking/$orderId",
            params: { orderId: data.orderId }
          });
        },
        onError: (err) => {
          const msg = err instanceof Error ? err.message : "Failed to place order. Please try again.";
          setApiError(msg);
          ue.error(msg);
        }
      }
    );
  };
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-lg mx-auto px-4 py-20 text-center",
        "data-ocid": "checkout.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-7xl mb-4", children: "🛒" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold text-foreground font-display mb-2", children: "Cart is empty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "Add items to your cart before checking out." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "bg-primary text-primary-foreground rounded-xl font-bold h-11 px-8",
              onClick: () => void navigate({ to: "/menu" }),
              "data-ocid": "checkout.browse_menu_button",
              children: "Go to Menu 🍽️"
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 py-6 pb-28 md:pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground font-display mb-5 flex items-center gap-2", children: "🛍️ Checkout" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", noValidate: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border p-5 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-bold text-foreground text-base flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { size: 16, className: "text-primary" }),
          "Delivery Details"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Label,
            {
              htmlFor: "name",
              className: "text-sm font-semibold text-foreground",
              children: [
                "Full Name ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "name",
              "data-ocid": "checkout.name_input",
              type: "text",
              placeholder: "Rahul Sharma",
              value: form.name,
              onChange: (e) => {
                setForm({ ...form, name: e.target.value });
                if (errors.name) setErrors({ ...errors, name: "" });
              },
              onBlur: () => {
                if (!form.name.trim())
                  setErrors({ ...errors, name: "Name is required" });
              },
              className: `rounded-xl border-border bg-background h-11 ${errors.name ? "border-destructive focus-visible:ring-destructive" : ""}`
            }
          ),
          errors.name && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              "data-ocid": "checkout.name.field_error",
              className: "text-xs text-destructive flex items-center gap-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 11 }),
                " ",
                errors.name
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Label,
            {
              htmlFor: "phone",
              className: "text-sm font-semibold text-foreground",
              children: [
                "Phone Number ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "phone",
              "data-ocid": "checkout.phone_input",
              type: "tel",
              placeholder: "9876543210",
              maxLength: 10,
              value: form.phone,
              onChange: (e) => {
                const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                setForm({ ...form, phone: val });
                if (errors.phone) setErrors({ ...errors, phone: "" });
              },
              onBlur: () => {
                if (form.phone && !validatePhone(form.phone))
                  setErrors({
                    ...errors,
                    phone: "Enter a valid 10-digit mobile number"
                  });
              },
              className: `rounded-xl border-border bg-background h-11 ${errors.phone ? "border-destructive focus-visible:ring-destructive" : ""}`
            }
          ),
          errors.phone && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              "data-ocid": "checkout.phone.field_error",
              className: "text-xs text-destructive flex items-center gap-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 11 }),
                " ",
                errors.phone
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Label,
            {
              htmlFor: "address",
              className: "text-sm font-semibold text-foreground",
              children: [
                "Delivery Address ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              id: "address",
              "data-ocid": "checkout.address_input",
              placeholder: "House no., Street, Area, Delhi — e.g. H-12, Rajouri Garden, New Delhi 110027",
              value: form.address,
              onChange: (e) => {
                setForm({ ...form, address: e.target.value });
                if (errors.address) setErrors({ ...errors, address: "" });
              },
              onBlur: () => {
                if (!form.address.trim())
                  setErrors({
                    ...errors,
                    address: "Delivery address is required"
                  });
              },
              rows: 3,
              className: `rounded-xl border-border bg-background resize-none text-sm ${errors.address ? "border-destructive focus-visible:ring-destructive" : ""}`
            }
          ),
          errors.address && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              "data-ocid": "checkout.address.field_error",
              className: "text-xs text-destructive flex items-center gap-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 11 }),
                " ",
                errors.address
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border p-5 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-bold text-foreground text-base flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 16, className: "text-primary" }),
          "Payment Method"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: PAYMENT_OPTIONS.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": `checkout.payment.${option.id.toLowerCase()}`,
            onClick: () => setPayment(option.id),
            className: `p-3 rounded-xl border text-left transition-smooth ${payment === option.id ? "border-primary bg-primary/10 shadow-subtle" : "border-border hover:border-primary/40"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: `flex items-center gap-1.5 font-bold text-sm ${payment === option.id ? "text-primary" : "text-foreground"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: payment === option.id ? "text-primary" : "text-muted-foreground",
                        children: option.icon
                      }
                    ),
                    option.label
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-snug", children: option.description })
            ]
          },
          option.id
        )) }),
        payment === "UPI" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "checkout.upi_panel",
            className: "bg-secondary/60 border border-border rounded-xl p-4 space-y-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "UPI Payment Details" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-card border border-border rounded-lg px-3 py-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "UPI ID" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground font-mono text-sm", children: "koras@upi" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "checkout.copy_upi_button",
                    onClick: handleCopyUPI,
                    className: "flex items-center gap-1.5 text-primary text-xs font-semibold hover:opacity-70 transition-smooth",
                    "aria-label": "Copy UPI ID",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 13 }),
                      "Copy"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                "📲 Pay ₹",
                getTotal(),
                " to this UPI ID and share screenshot with us on WhatsApp."
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border p-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-bold text-foreground text-sm flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { size: 15, className: "text-primary" }),
          "Apply Coupon"
        ] }),
        couponCode ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-green-50 border border-green-200 rounded-xl px-3 py-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              CircleCheckBig,
              {
                size: 15,
                className: "text-green-600 flex-shrink-0"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-green-700", children: [
              couponCode,
              " · Saved ₹",
              discount,
              "!"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "checkout.remove_coupon_button",
              onClick: () => removeCoupon(),
              className: "text-xs text-muted-foreground hover:text-destructive transition-smooth",
              children: "Remove"
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              "data-ocid": "checkout.coupon_input",
              type: "text",
              placeholder: "Enter code e.g. FLAT50",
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
              "data-ocid": "checkout.apply_coupon_button",
              onClick: handleApplyCoupon,
              disabled: validateCoupon.isPending || !couponInput.trim(),
              variant: "outline",
              className: "rounded-xl border-primary text-primary hover:bg-primary/10 h-10 font-semibold px-4 min-w-[72px]",
              children: validateCoupon.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "animate-spin" }) : "Apply"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border p-5 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-bold text-foreground text-base", children: "🧾 Order Summary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 max-h-52 overflow-y-auto pr-1", children: items.map((item, i) => {
          const label = sizeLabel(item.size);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `checkout.item.${i + 1}`,
              className: "flex justify-between text-sm",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground min-w-0 truncate pr-2", children: [
                  item.menuItem.name,
                  label ? ` (${label})` : "",
                  " × ",
                  item.quantity
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground flex-shrink-0", children: [
                  "₹",
                  cartItemPrice(item) * item.quantity
                ] })
              ]
            },
            `${item.menuItem.id}-${item.size}`
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "₹",
            getSubtotal()
          ] })
        ] }),
        discount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm font-medium", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-green-100 text-green-700 border-green-200 text-[10px] px-1.5", children: "SAVED" }),
            "Coupon discount"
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
        ] })
      ] }),
      apiError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "checkout.error_state",
          className: "bg-destructive/10 border border-destructive/30 rounded-xl p-4 flex items-start gap-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              CircleAlert,
              {
                size: 16,
                className: "text-destructive flex-shrink-0 mt-0.5"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-destructive", children: "Order failed" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: apiError })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "submit",
                "data-ocid": "checkout.retry_button",
                className: "flex items-center gap-1.5 text-primary text-xs font-semibold hover:opacity-70 transition-smooth flex-shrink-0",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 13 }),
                  "Retry"
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          "data-ocid": "checkout.submit_button",
          disabled: placeOrder.isPending,
          className: "w-full bg-primary text-primary-foreground font-bold rounded-xl h-14 text-base shadow-elevated transition-smooth hover:opacity-90",
          children: placeOrder.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 16, className: "mr-2 animate-spin" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-ocid": "checkout.loading_state", children: "Placing Order..." })
          ] }) : `Place Order · ₹${getTotal()}`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground pb-2", children: "🕐 Estimated delivery: 30–45 minutes. By placing an order you agree to our terms." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 bg-secondary/50 rounded-2xl border border-border p-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-2", children: "Prefer to order directly?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
        "Tap the ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-[#25D366]", children: "WhatsApp" }),
        " ",
        "button at the bottom of the screen to send your order."
      ] })
    ] })
  ] });
}
export {
  CheckoutPage as default
};
