import { c as createLucideIcon, R as React, u as useNavigate, r as reactExports, a as useCartStore, j as jsxRuntimeExports, B as Badge, b as Button, C as CATEGORIES, M as MapPin } from "./index-BO_ZlIWz.js";
import { M as MenuItemCard, F as Flame } from "./MenuItemCard-X4Hx5fSI.js";
import { m as menuData } from "./menuData-BitkSIjh.js";
import { S as Star } from "./star-BfiD9dU_.js";
import { T as Truck } from "./truck-DaUnVvZW.js";
import { C as Clock, P as Phone } from "./phone-CWkyu4zK.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z", key: "hou9p0" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }]
];
const ShoppingBag = createLucideIcon("shopping-bag", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode);
var DefaultContext = {
  color: void 0,
  size: void 0,
  className: void 0,
  style: void 0,
  attr: void 0
};
var IconContext = React.createContext && /* @__PURE__ */ React.createContext(DefaultContext);
var _excluded = ["attr", "size", "title"];
function _objectWithoutProperties(e, t) {
  if (null == e) return {};
  var o, r, i = _objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (-1 !== e.indexOf(n)) continue;
    t[n] = r[n];
  }
  return t;
}
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function(n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r2) {
      return Object.getOwnPropertyDescriptor(e, r2).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
      _defineProperty(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function Tree2Element(tree) {
  return tree && tree.map((node, i) => /* @__PURE__ */ React.createElement(node.tag, _objectSpread({
    key: i
  }, node.attr), Tree2Element(node.child)));
}
function GenIcon(data) {
  return (props) => /* @__PURE__ */ React.createElement(IconBase, _extends({
    attr: _objectSpread({}, data.attr)
  }, props), Tree2Element(data.child));
}
function IconBase(props) {
  var elem = (conf) => {
    var {
      attr,
      size,
      title
    } = props, svgProps = _objectWithoutProperties(props, _excluded);
    var computedSize = size || conf.size || "1em";
    var className;
    if (conf.className) className = conf.className;
    if (props.className) className = (className ? className + " " : "") + props.className;
    return /* @__PURE__ */ React.createElement("svg", _extends({
      stroke: "currentColor",
      fill: "currentColor",
      strokeWidth: "0"
    }, conf.attr, attr, svgProps, {
      className,
      style: _objectSpread(_objectSpread({
        color: props.color || conf.color
      }, conf.style), props.style),
      height: computedSize,
      width: computedSize,
      xmlns: "http://www.w3.org/2000/svg"
    }), title && /* @__PURE__ */ React.createElement("title", null, title), props.children);
  };
  return IconContext !== void 0 ? /* @__PURE__ */ React.createElement(IconContext.Consumer, null, (conf) => elem(conf)) : elem(DefaultContext);
}
function SiWhatsapp(props) {
  return GenIcon({ "attr": { "role": "img", "viewBox": "0 0 24 24" }, "child": [{ "tag": "path", "attr": { "d": "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" }, "child": [] }] })(props);
}
function useReveal() {
  const ref = reactExports.useRef(null);
  const [visible, setVisible] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}
const categoryIcons = {
  All: "🍽️",
  Momos: "🥟",
  Burger: "🍔",
  Pizza: "🍕",
  Shakes: "🥤",
  Others: "🍜"
};
const bestSellerImages = {
  17: "/assets/generated/bestseller-afghani-momos.dim_400x300.jpg",
  11: "/assets/generated/bestseller-panfry-momos.dim_400x300.jpg",
  25: "/assets/generated/bestseller-kurkure-burger.dim_400x300.jpg",
  24: "/assets/generated/bestseller-koras-burger.dim_400x300.jpg",
  33: "/assets/generated/bestseller-supreme-pizza.dim_400x300.jpg",
  32: "/assets/generated/bestseller-paneer-pizza.dim_400x300.jpg"
};
const featuredIds = [17, 11, 25, 24, 33, 32];
const featuredBestSellers = featuredIds.map((id) => menuData.find((item) => item.id === id)).filter(Boolean);
const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    rating: 5,
    time: "2 days ago",
    text: "Absolutely love the Paneer Afghani Momos! The creamy sauce is to die for. Definitely my go-to spot in Delhi.",
    avatar: "PS"
  },
  {
    id: 2,
    name: "Rahul Verma",
    rating: 4,
    time: "1 week ago",
    text: "Kurkure Burger is insanely good. Super crunchy, fresh ingredients. Fast delivery too!",
    avatar: "RV"
  },
  {
    id: 3,
    name: "Ananya Singh",
    rating: 4,
    time: "3 days ago",
    text: "Best momos in Delhi! Tried the Pan Fry Momos — perfectly crispy outside, juicy inside. 10/10 would reorder.",
    avatar: "AS"
  },
  {
    id: 4,
    name: "Karan Mehta",
    rating: 5,
    time: "5 days ago",
    text: "Koras Special Burger lives up to the hype! The secret sauce is amazing. Great value for money.",
    avatar: "KM"
  }
];
const ratingBreakdown = [
  { stars: 5, pct: 52 },
  { stars: 4, pct: 28 },
  { stars: 3, pct: 13 },
  { stars: 2, pct: 5 },
  { stars: 1, pct: 2 }
];
function StarRow({ rating, size = 16 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Star,
    {
      size,
      className: s <= rating ? "fill-accent text-accent" : "fill-muted text-muted-foreground"
    },
    s
  )) });
}
function BestSellerCard({
  item,
  index
}) {
  const imgSrc = bestSellerImages[item.id] ?? "/assets/generated/hero-momos-banner.dim_1200x600.jpg";
  const price = item.priceVariant.kind === "single" ? item.priceVariant.price : item.priceVariant.kind === "halfFull" ? item.priceVariant.half : item.priceVariant.small;
  const addItem = useCartStore((s) => s.addItem);
  const defaultSize = item.priceVariant.kind === "halfFull" ? "half" : item.priceVariant.kind === "twoSizes" ? "small" : "single";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `bestsellers.item.${index}`,
      className: "bg-card rounded-2xl border border-border overflow-hidden shadow-subtle hover:shadow-elevated transition-smooth hover:-translate-y-1 group",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: imgSrc,
              alt: item.name,
              className: "w-full h-44 object-cover group-hover:scale-105 transition-smooth duration-500",
              loading: "lazy"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 left-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-primary text-primary-foreground text-[11px] font-bold px-2.5 py-1 rounded-full shadow-elevated", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { size: 10, className: "mr-1 fill-primary-foreground" }),
            "Trending 🔥"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center justify-center w-6 h-6 rounded border-2 border-green-500 bg-card text-green-600 text-[9px] font-bold", children: "V" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground text-sm leading-snug mb-1 group-hover:text-primary transition-colors line-clamp-1", children: item.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-3 line-clamp-1", children: item.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground block", children: "Starts at" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-base font-bold text-primary", children: [
                "₹",
                price
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                "data-ocid": `bestsellers.add_button.${index}`,
                onClick: () => addItem(item, defaultSize),
                className: "h-8 px-4 text-xs font-bold rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground transition-smooth",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 13, className: "mr-1" }),
                  "Add"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function ReviewCard({
  review,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `reviews.item.${index}`,
      className: "bg-card rounded-2xl border border-border p-5 flex flex-col gap-3 shadow-subtle hover:shadow-elevated transition-smooth",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold text-sm flex-shrink-0", children: review.avatar }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: review.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: review.time })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StarRow, { rating: review.rating, size: 13 })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground leading-relaxed", children: [
          '"',
          review.text,
          '"'
        ] })
      ]
    }
  );
}
function HomePage() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = reactExports.useState("All");
  const itemCount = useCartStore((s) => s.getItemCount());
  const heroReveal = useReveal();
  const bestSellersReveal = useReveal();
  const reviewsReveal = useReveal();
  const locationReveal = useReveal();
  const ctaReveal = useReveal();
  const whatsappMsg = encodeURIComponent(
    "Hi Koras Cafe! I want to order some items. Please confirm availability and share the menu. 🙏"
  );
  function scrollToMenu() {
    const el = document.getElementById("menu-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }
  const filteredItems = activeCategory === "All" ? menuData.slice(0, 8) : menuData.filter((i) => i.category === activeCategory).slice(0, 8);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        "data-ocid": "hero.section",
        className: "relative min-h-[92vh] flex items-center overflow-hidden",
        style: {
          background: "linear-gradient(135deg, oklch(0.94 0.04 22) 0%, oklch(0.97 0.03 60) 50%, oklch(0.92 0.06 30) 100%)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "aria-hidden": true,
              className: "absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-30 pointer-events-none",
              style: {
                background: "radial-gradient(circle, oklch(0.67 0.21 33 / 0.35) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "aria-hidden": true,
              className: "absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] rounded-full opacity-20 pointer-events-none",
              style: {
                background: "radial-gradient(circle, oklch(0.84 0.16 64 / 0.4) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 w-full grid lg:grid-cols-2 gap-10 items-center py-16 lg:py-20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                ref: heroReveal.ref,
                className: `transition-all duration-700 ${heroReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-4 px-3 py-1.5 text-xs font-semibold bg-primary/10 text-primary border border-primary/20 rounded-full", children: "🌿 Fresh · Healthy · Delicious" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl md:text-6xl font-extrabold text-foreground leading-[1.05] mb-2", children: "Koras Cafe" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl md:text-2xl font-semibold text-primary mb-5 font-display", children: "The Healthy Momos Wala" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base text-muted-foreground max-w-md mb-8 leading-relaxed", children: "Delhi's most loved momos joint — made fresh, served hot. Experience healthy dumplings with bold flavours." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass rounded-2xl p-4 mb-8 max-w-sm border border-border/40 shadow-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mb-0.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 15, className: "fill-accent text-accent" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-extrabold text-foreground text-lg leading-none", children: "4.1" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground font-medium", children: "Rating" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8 bg-border" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mb-0.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 13, className: "text-primary" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-extrabold text-foreground text-lg leading-none", children: "500+" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground font-medium", children: "Happy Customers" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8 bg-border" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mb-0.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { size: 13, className: "text-primary" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-extrabold text-foreground text-sm leading-none", children: "Free" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground font-medium", children: "Delhi Delivery" })
                    ] })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        "data-ocid": "hero.order_now_button",
                        onClick: () => void navigate({ to: "/menu" }),
                        className: "h-12 px-8 text-base font-bold rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-elevated transition-smooth hover:scale-105 active:scale-95",
                        children: [
                          "Order Now",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 18, className: "ml-1" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        variant: "outline",
                        "data-ocid": "hero.browse_menu_button",
                        onClick: scrollToMenu,
                        className: "h-12 px-8 text-base font-semibold rounded-2xl border-2 border-primary/30 text-primary hover:bg-secondary hover:border-primary/60 transition-smooth",
                        children: "Browse Menu"
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `relative transition-all duration-700 delay-200 ${heroReveal.visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-3xl overflow-hidden shadow-elevated border border-border/20", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: "/assets/generated/hero-momos-banner.dim_1200x600.jpg",
                        alt: "Koras Cafe — Fresh Momos",
                        className: "w-full h-72 lg:h-96 object-cover"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-4 -left-4 glass rounded-2xl px-4 py-3 shadow-elevated border border-border/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 15, className: "text-primary" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: "Open 11am – 11pm" })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-3 -right-3 glass rounded-2xl px-4 py-2.5 shadow-elevated border border-border/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "🥟" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-foreground", children: "50+ Items" })
                  ] }) })
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "menu-section",
        "data-ocid": "categories.section",
        className: "bg-card border-b border-border sticky top-16 z-20 shadow-subtle",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 overflow-x-auto pb-0.5", children: CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": `categories.tab.${cat.toLowerCase()}`,
            onClick: () => setActiveCategory(cat),
            className: `flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-smooth flex-shrink-0 ${activeCategory === cat ? "bg-primary text-primary-foreground shadow-subtle" : "bg-background border border-border text-muted-foreground hover:border-primary/40 hover:text-primary"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: categoryIcons[cat] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: cat })
            ]
          },
          cat
        )) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "bestsellers.section", className: "py-14 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref: bestSellersReveal.ref,
        className: `max-w-6xl mx-auto px-4 transition-all duration-700 ${bestSellersReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: "🔥" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl md:text-3xl font-extrabold text-foreground", children: "Our Best Sellers" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Most ordered items loved by our customers" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                "data-ocid": "bestsellers.view_all_button",
                onClick: () => void navigate({ to: "/menu" }),
                className: "text-primary font-semibold text-sm hover:bg-secondary transition-smooth hidden sm:flex items-center gap-1",
                children: [
                  "View All ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16 })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-4 mt-6", children: featuredBestSellers.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(BestSellerCard, { item, index: i + 1 }, item.id)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 flex sm:hidden justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              "data-ocid": "bestsellers.view_all_mobile_button",
              onClick: () => void navigate({ to: "/menu" }),
              className: "border-primary/30 text-primary font-semibold hover:bg-secondary",
              children: [
                "View Full Menu ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16, className: "ml-1" })
              ]
            }
          ) })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "menu.section",
        className: "py-10",
        style: {
          background: "linear-gradient(180deg, oklch(0.96 0.02 22) 0%, oklch(0.9975 0.005 0) 100%)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 22, className: "text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl md:text-2xl font-bold text-foreground", children: activeCategory === "All" ? "All Menu Items" : activeCategory }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-secondary text-primary border border-primary/20 text-xs font-bold", children: [
              activeCategory === "All" ? menuData.length : menuData.filter((i) => i.category === activeCategory).length,
              " ",
              "items"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3", children: filteredItems.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItemCard, { item, index: idx + 1 }, item.id)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              "data-ocid": "menu.see_full_menu_button",
              onClick: () => void navigate({ to: "/menu" }),
              className: "h-12 px-8 text-base font-bold rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-elevated transition-smooth hover:scale-105 active:scale-95",
              children: [
                "See Full Menu",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 18, className: "ml-1" })
              ]
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 bg-background border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl md:text-3xl font-extrabold text-foreground", children: "Why Koras Cafe? 🌿" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Healthy, fresh, and oh-so-delicious" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: [
        {
          icon: "🥗",
          title: "100% Veg",
          desc: "Pure vegetarian with fresh ingredients"
        },
        {
          icon: "🔥",
          title: "Made Fresh",
          desc: "Every order cooked fresh, not reheated"
        },
        {
          icon: "💚",
          title: "Healthy Choice",
          desc: "Low oil, high nutrition momos"
        },
        {
          icon: "⚡",
          title: "Fast Delivery",
          desc: "Hot food in 30-45 minutes"
        }
      ].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-2xl p-5 border border-border text-center hover:shadow-subtle hover:-translate-y-0.5 transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl mb-2", children: f.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground text-sm", children: f.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: f.desc })
          ]
        },
        f.title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "reviews.section",
        className: "py-14",
        style: {
          background: "linear-gradient(135deg, oklch(0.96 0.02 22) 0%, oklch(0.9975 0.005 0) 100%)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: reviewsReveal.ref,
            className: `max-w-6xl mx-auto px-4 transition-all duration-700 ${reviewsReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-10 items-start", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl md:text-3xl font-extrabold text-foreground mb-2", children: "Customer Reviews" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "What our happy customers say" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border p-6 shadow-subtle", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-3 mb-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-5xl font-extrabold text-foreground leading-none", children: "4.1" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(StarRow, { rating: 4 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Based on 500+ orders" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ratingBreakdown.map(({ stars, pct }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-2 text-xs",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 text-muted-foreground text-right font-medium", children: stars }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Star,
                          {
                            size: 11,
                            className: "fill-accent text-accent flex-shrink-0"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "h-full bg-primary rounded-full",
                            style: { width: `${pct}%` }
                          }
                        ) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "w-7 text-muted-foreground font-medium text-right", children: [
                          pct,
                          "%"
                        ] })
                      ]
                    },
                    stars
                  )) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2 grid sm:grid-cols-2 gap-4", children: reviews.map((review, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewCard, { review, index: i + 1 }, review.id)) })
            ] })
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "location.section",
        className: "py-14 bg-background border-t border-border",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: locationReveal.ref,
            className: `max-w-6xl mx-auto px-4 transition-all duration-700 ${locationReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-10 items-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 22, className: "text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl md:text-3xl font-extrabold text-foreground", children: "Find Us" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "Visit us in Delhi or order online" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border p-6 shadow-subtle space-y-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 17, className: "text-primary" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: "Koras Cafe – The Healthy Momos Wala" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
                        "Shop No. 12, Lajpat Nagar Market",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                        "New Delhi – 110024, India"
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 17, className: "text-primary" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Call us" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "a",
                        {
                          href: "tel:+919876543210",
                          className: "font-semibold text-foreground text-sm hover:text-primary transition-smooth",
                          children: "+91 98765 43210"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 17, className: "text-primary" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Opening hours" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: "Mon – Sun: 11:00 AM – 11:00 PM" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-2 border-t border-border flex flex-wrap gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-green-50 text-green-700 border border-green-200 text-xs font-semibold rounded-full", children: "✅ Open Now" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-secondary text-primary border border-primary/20 text-xs font-semibold rounded-full", children: "🛵 Free Delivery in Delhi" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-accent/20 text-foreground border border-accent/40 text-xs font-semibold rounded-full", children: "🎟️ Use: FLAT50" })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl overflow-hidden shadow-elevated border border-border h-80", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "iframe",
                {
                  title: "Koras Cafe Location – Delhi",
                  src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14010.832267049494!2d77.23459!3d28.56989!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3a7f1f6d5c7%3A0x1e0b1f2c3a4b5c6d!2sLajpat+Nagar%2C+New+Delhi!5e0!3m2!1sen!2sin!4v1234567890",
                  width: "100%",
                  height: "100%",
                  style: { border: 0 },
                  allowFullScreen: true,
                  loading: "lazy",
                  referrerPolicy: "no-referrer-when-downgrade"
                }
              ) })
            ] })
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        "data-ocid": "cta.section",
        className: "py-16 relative overflow-hidden",
        style: {
          background: "linear-gradient(135deg, oklch(0.67 0.21 33) 0%, oklch(0.72 0.18 45) 50%, oklch(0.84 0.16 64) 100%)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "aria-hidden": true,
              className: "absolute inset-0 opacity-10 pointer-events-none",
              children: ["🥟", "🍔", "🍕", "🥤", "🍜"].map((emoji, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "absolute text-5xl select-none",
                  style: {
                    top: `${[15, 60, 20, 70, 40][i]}%`,
                    left: `${[5, 15, 80, 88, 50][i]}%`,
                    transform: `rotate(${[15, -20, 25, -15, 10][i]}deg)`
                  },
                  children: emoji
                },
                emoji
              ))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              ref: ctaReveal.ref,
              className: `max-w-2xl mx-auto px-4 text-center transition-all duration-700 relative z-10 ${ctaReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl block mb-4", children: "🥟" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-extrabold text-primary-foreground mb-3", children: "Ready to Order?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-base text-primary-foreground/80 mb-8 max-w-md mx-auto", children: [
                  "Fresh momos, crispy burgers & more — delivered hot to your door. Use code ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-primary-foreground", children: "FLAT50" }),
                  " for ₹50 off your first order!"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: `https://wa.me/919876543210?text=${whatsappMsg}`,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "data-ocid": "cta.whatsapp_button",
                      className: "inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl font-bold text-base bg-[#25D366] hover:bg-[#20b858] text-white shadow-elevated transition-smooth hover:scale-105 active:scale-95",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SiWhatsapp, { size: 20 }),
                        "Order on WhatsApp"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      "data-ocid": "cta.browse_menu_button",
                      onClick: () => void navigate({ to: "/menu" }),
                      className: "px-8 py-3.5 text-base font-bold rounded-2xl bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground border-2 border-primary-foreground/40 backdrop-blur-sm transition-smooth hover:scale-105 active:scale-95",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 18, className: "mr-2" }),
                        "Browse Full Menu"
                      ]
                    }
                  )
                ] }),
                itemCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "cta.view_cart_button",
                    onClick: () => void navigate({ to: "/cart" }),
                    className: "mt-4 text-primary-foreground/80 text-sm underline underline-offset-2 hover:text-primary-foreground transition-smooth",
                    children: [
                      "You have ",
                      itemCount,
                      " item",
                      itemCount > 1 ? "s" : "",
                      " in your cart →"
                    ]
                  }
                )
              ]
            }
          )
        ]
      }
    )
  ] });
}
export {
  HomePage as default
};
