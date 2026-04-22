import { c as createLucideIcon, m as useParams, u as useNavigate, r as reactExports, j as jsxRuntimeExports, d as Skeleton, b as Button, H as House, M as MapPin } from "./index-BO_ZlIWz.js";
import { b as useGetOrder, C as CircleCheckBig } from "./useOrders-DiG9KQlg.js";
import { C as Clock, P as Phone } from "./phone-CWkyu4zK.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "18.5", cy: "17.5", r: "3.5", key: "15x4ox" }],
  ["circle", { cx: "5.5", cy: "17.5", r: "3.5", key: "1noe27" }],
  ["circle", { cx: "15", cy: "5", r: "1", key: "19l28e" }],
  ["path", { d: "M12 17.5V14l-3-3 4-3 2 3h2", key: "1npguv" }]
];
const Bike = createLucideIcon("bike", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]];
const Circle = createLucideIcon("circle", __iconNode$1);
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
      d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
      key: "1a0edw"
    }
  ],
  ["path", { d: "M12 22V12", key: "d0xqtd" }],
  ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
  ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]
];
const Package = createLucideIcon("package", __iconNode);
const STEPS = [
  { icon: CircleCheckBig, label: "Confirmed", key: "confirmed" },
  { icon: Package, label: "Preparing", key: "preparing" },
  { icon: Bike, label: "On the Way", key: "on_the_way" },
  { icon: MapPin, label: "Delivered", key: "delivered" }
];
function getStepIndex(status) {
  const map = {
    placed: 0,
    confirmed: 0,
    preparing: 1,
    out_for_delivery: 2,
    on_the_way: 2,
    delivered: 3
  };
  return map[status.toLowerCase()] ?? 0;
}
function StatusIcon({
  Icon,
  done,
  active
}) {
  if (active) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-9 h-9", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-full bg-primary/20 animate-ping" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 15, className: "text-primary-foreground" }) })
    ] });
  }
  if (done) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 15, className: "text-primary-foreground" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-muted border-2 border-border flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { size: 14, className: "text-muted-foreground" }) });
}
function OrderDetailsCard({ order }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border p-5 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-bold text-foreground font-display", children: "Order Details" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
        "#",
        order.orderId.slice(-8)
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-x-4 gap-y-2 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Customer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium text-right", children: order.customerName }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Phone" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground text-right", children: order.phone }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Payment" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground text-right capitalize", children: order.paymentMethod }),
      order.couponCode && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Coupon" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold text-right", children: order.couponCode })
      ] }),
      order.discount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Discount" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-green-600 font-semibold text-right", children: [
          "-₹",
          order.discount
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-semibold", children: "Total" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary font-bold text-right text-base", children: [
        "₹",
        order.totalAmount
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-secondary/60 rounded-xl p-3 flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 14, className: "text-primary shrink-0 mt-0.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Delivering to" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground font-medium leading-snug", children: order.address })
      ] })
    ] })
  ] });
}
function OrderTrackingPage() {
  var _a;
  const { orderId } = useParams({ from: "/order-tracking/$orderId" });
  const navigate = useNavigate();
  const { data: order, isLoading } = useGetOrder(orderId);
  const [fakeStep, setFakeStep] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!order) return;
    const baseStep = getStepIndex(order.status);
    if (baseStep >= 2) {
      setFakeStep(null);
      return;
    }
    let elapsed = 0;
    const interval = setInterval(() => {
      elapsed += 1;
      if (elapsed >= 30) {
        setFakeStep(2);
      } else if (elapsed >= 10) {
        setFakeStep(1);
      } else {
        setFakeStep(baseStep);
      }
    }, 1e3);
    return () => clearInterval(interval);
  }, [order]);
  const displayStep = fakeStep !== null ? fakeStep : order ? getStepIndex(order.status) : 0;
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "order_tracking.loading_state",
        className: "max-w-lg mx-auto px-4 py-8 space-y-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48 rounded-xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 rounded-2xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-52 rounded-2xl" })
        ]
      }
    );
  }
  if (!order) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "order_tracking.error_state",
        className: "max-w-lg mx-auto px-4 py-16 flex flex-col items-center text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-secondary flex items-center justify-center text-4xl mb-5", children: "🔍" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground font-display mb-2", children: "Order Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-1", children: "We couldn't find order with ID:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary font-mono font-semibold text-sm mb-6 bg-secondary px-3 py-1 rounded-lg", children: orderId }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              "data-ocid": "order_tracking.go_home_button",
              className: "bg-primary text-primary-foreground rounded-xl font-semibold px-6 h-11",
              onClick: () => void navigate({ to: "/" }),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 15, className: "mr-2" }),
                "Go to Home"
              ]
            }
          )
        ]
      }
    );
  }
  const progressPct = displayStep / (STEPS.length - 1) * 100;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-lg mx-auto px-4 py-6 pb-28 md:pb-8",
      "data-ocid": "order_tracking.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-3xl mx-auto mb-3 shadow-elevated", children: "🛵" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground font-display", children: "Order Tracking" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-1", children: [
            "Live order status for #",
            order.orderId.slice(-8)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card rounded-2xl border border-border p-5 mb-4",
            "data-ocid": "order_tracking.status_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground", children: "Status" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-primary/10 text-primary border border-primary/20 text-xs font-bold px-3 py-1 rounded-full capitalize", children: ((_a = STEPS[displayStep]) == null ? void 0 : _a.label) ?? order.status.replace(/_/g, " ") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-[18px] left-[18px] right-[18px] h-0.5 bg-border" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute top-[18px] left-[18px] h-0.5 bg-primary transition-all duration-700 ease-out",
                    style: {
                      width: `calc(${progressPct}% - 36px + ${progressPct === 0 ? 0 : 36}px)`
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex items-start justify-between", children: STEPS.map((step, i) => {
                  const Icon = step.icon;
                  const done = i < displayStep;
                  const active = i === displayStep;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex flex-col items-center gap-2 z-10",
                      "data-ocid": `tracking.step.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusIcon, { Icon, done, active }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: `text-[10px] font-semibold text-center leading-tight max-w-[56px] ${done || active ? "text-primary" : "text-muted-foreground"}`,
                            children: step.label
                          }
                        )
                      ]
                    },
                    step.key
                  );
                }) })
              ] }),
              order.estimatedDelivery && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-5 bg-secondary/60 rounded-xl px-3 py-2 border border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 14, className: "text-primary shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-foreground", children: [
                  "Est. delivery: ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: order.estimatedDelivery })
                ] })
              ] }),
              displayStep < 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground text-center mt-3", children: [
                displayStep === 0 && "Your order has been confirmed. We're getting started! 🎉",
                displayStep === 1 && "Our chefs are preparing your delicious order! 👨‍🍳",
                displayStep === 2 && "Your order is on its way to you! 🛵"
              ] }),
              displayStep === 3 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-green-600 font-semibold text-center mt-3", children: "✅ Delivered! Enjoy your meal!" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(OrderDetailsCard, { order }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: `tel:${order.phone}`,
              "data-ocid": "order_tracking.call_button",
              className: "flex-1",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  className: "w-full rounded-xl h-12 font-semibold border-border hover:bg-secondary/60 transition-smooth",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 15, className: "mr-2 text-primary" }),
                    "Call Us"
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              "data-ocid": "order_tracking.order_again_button",
              className: "flex-1 bg-primary text-primary-foreground font-bold rounded-xl h-12 shadow-subtle",
              onClick: () => void navigate({ to: "/menu" }),
              children: "Order Again 🥟"
            }
          )
        ] })
      ]
    }
  );
}
export {
  OrderTrackingPage as default
};
