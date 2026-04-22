import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import {
  ChevronRight,
  Clock,
  Flame,
  MapPin,
  Phone,
  ShoppingBag,
  Star,
  TrendingUp,
  Truck,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import { MenuItemCard } from "../components/MenuItemCard";
import { menuData } from "../data/menuData";
import { useCartStore } from "../store/cartStore";
import type { CartItem, Category } from "../types";
import { CATEGORIES } from "../types";

// ─── Scroll-reveal hook ──────────────────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

// ─── Category icon map ───────────────────────────────────────────────────────
const categoryIcons: Record<Category, string> = {
  All: "🍽️",
  Momos: "🥟",
  Burger: "🍔",
  Pizza: "🍕",
  Shakes: "🥤",
  Others: "🍜",
};

// ─── Best seller image map ───────────────────────────────────────────────────
const bestSellerImages: Record<number, string> = {
  17: "/assets/generated/bestseller-afghani-momos.dim_400x300.jpg",
  11: "/assets/generated/bestseller-panfry-momos.dim_400x300.jpg",
  25: "/assets/generated/bestseller-kurkure-burger.dim_400x300.jpg",
  24: "/assets/generated/bestseller-koras-burger.dim_400x300.jpg",
  33: "/assets/generated/bestseller-supreme-pizza.dim_400x300.jpg",
  32: "/assets/generated/bestseller-paneer-pizza.dim_400x300.jpg",
};

// Featured best seller IDs per requirements
const featuredIds = [17, 11, 25, 24, 33, 32];
const featuredBestSellers = featuredIds
  .map((id) => menuData.find((item) => item.id === id))
  .filter(Boolean) as (typeof menuData)[number][];

// ─── Reviews ─────────────────────────────────────────────────────────────────
const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    rating: 5,
    time: "2 days ago",
    text: "Absolutely love the Paneer Afghani Momos! The creamy sauce is to die for. Definitely my go-to spot in Delhi.",
    avatar: "PS",
  },
  {
    id: 2,
    name: "Rahul Verma",
    rating: 4,
    time: "1 week ago",
    text: "Kurkure Burger is insanely good. Super crunchy, fresh ingredients. Fast delivery too!",
    avatar: "RV",
  },
  {
    id: 3,
    name: "Ananya Singh",
    rating: 4,
    time: "3 days ago",
    text: "Best momos in Delhi! Tried the Pan Fry Momos — perfectly crispy outside, juicy inside. 10/10 would reorder.",
    avatar: "AS",
  },
  {
    id: 4,
    name: "Karan Mehta",
    rating: 5,
    time: "5 days ago",
    text: "Koras Special Burger lives up to the hype! The secret sauce is amazing. Great value for money.",
    avatar: "KM",
  },
];

const ratingBreakdown = [
  { stars: 5, pct: 52 },
  { stars: 4, pct: 28 },
  { stars: 3, pct: 13 },
  { stars: 2, pct: 5 },
  { stars: 1, pct: 2 },
];

// ─── Star row ─────────────────────────────────────────────────────────────────
function StarRow({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={size}
          className={
            s <= rating
              ? "fill-accent text-accent"
              : "fill-muted text-muted-foreground"
          }
        />
      ))}
    </div>
  );
}

// ─── Best Seller Card ─────────────────────────────────────────────────────────
function BestSellerCard({
  item,
  index,
}: {
  item: (typeof featuredBestSellers)[number];
  index: number;
}) {
  const imgSrc =
    bestSellerImages[item.id] ??
    "/assets/generated/hero-momos-banner.dim_1200x600.jpg";
  const price =
    item.priceVariant.kind === "single"
      ? item.priceVariant.price
      : item.priceVariant.kind === "halfFull"
        ? item.priceVariant.half
        : item.priceVariant.small;

  const addItem = useCartStore((s) => s.addItem);
  const defaultSize: CartItem["size"] =
    item.priceVariant.kind === "halfFull"
      ? "half"
      : item.priceVariant.kind === "twoSizes"
        ? "small"
        : "single";

  return (
    <div
      data-ocid={`bestsellers.item.${index}`}
      className="bg-card rounded-2xl border border-border overflow-hidden shadow-subtle hover:shadow-elevated transition-smooth hover:-translate-y-1 group"
    >
      <div className="relative overflow-hidden">
        <img
          src={imgSrc}
          alt={item.name}
          className="w-full h-44 object-cover group-hover:scale-105 transition-smooth duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <Badge className="bg-primary text-primary-foreground text-[11px] font-bold px-2.5 py-1 rounded-full shadow-elevated">
            <Flame size={10} className="mr-1 fill-primary-foreground" />
            Trending 🔥
          </Badge>
        </div>
        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center justify-center w-6 h-6 rounded border-2 border-green-500 bg-card text-green-600 text-[9px] font-bold">
            V
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-foreground text-sm leading-snug mb-1 group-hover:text-primary transition-colors line-clamp-1">
          {item.name}
        </h3>
        <p className="text-xs text-muted-foreground mb-3 line-clamp-1">
          {item.description}
        </p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] text-muted-foreground block">
              Starts at
            </span>
            <p className="text-base font-bold text-primary">₹{price}</p>
          </div>
          <Button
            size="sm"
            data-ocid={`bestsellers.add_button.${index}`}
            onClick={() => addItem(item, defaultSize)}
            className="h-8 px-4 text-xs font-bold rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground transition-smooth"
          >
            <ShoppingBag size={13} className="mr-1" />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Review Card ──────────────────────────────────────────────────────────────
function ReviewCard({
  review,
  index,
}: {
  review: (typeof reviews)[number];
  index: number;
}) {
  return (
    <div
      data-ocid={`reviews.item.${index}`}
      className="bg-card rounded-2xl border border-border p-5 flex flex-col gap-3 shadow-subtle hover:shadow-elevated transition-smooth"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold text-sm flex-shrink-0">
            {review.avatar}
          </div>
          <div>
            <p className="font-semibold text-foreground text-sm">
              {review.name}
            </p>
            <p className="text-xs text-muted-foreground">{review.time}</p>
          </div>
        </div>
        <StarRow rating={review.rating} size={13} />
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">
        "{review.text}"
      </p>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function HomePage() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const itemCount = useCartStore((s) => s.getItemCount());

  const heroReveal = useReveal();
  const bestSellersReveal = useReveal();
  const reviewsReveal = useReveal();
  const locationReveal = useReveal();
  const ctaReveal = useReveal();

  const whatsappMsg = encodeURIComponent(
    "Hi Koras Cafe! I want to order some items. Please confirm availability and share the menu. 🙏",
  );

  function scrollToMenu() {
    const el = document.getElementById("menu-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  const filteredItems =
    activeCategory === "All"
      ? menuData.slice(0, 8)
      : menuData.filter((i) => i.category === activeCategory).slice(0, 8);

  return (
    <div className="bg-background">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        data-ocid="hero.section"
        className="relative min-h-[92vh] flex items-center overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.94 0.04 22) 0%, oklch(0.97 0.03 60) 50%, oklch(0.92 0.06 30) 100%)",
        }}
      >
        {/* Decorative blobs */}
        <div
          aria-hidden
          className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-30 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, oklch(0.67 0.21 33 / 0.35) 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden
          className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] rounded-full opacity-20 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, oklch(0.84 0.16 64 / 0.4) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-6xl mx-auto px-4 w-full grid lg:grid-cols-2 gap-10 items-center py-16 lg:py-20">
          {/* Left content */}
          <div
            ref={heroReveal.ref}
            className={`transition-all duration-700 ${heroReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <Badge className="mb-4 px-3 py-1.5 text-xs font-semibold bg-primary/10 text-primary border border-primary/20 rounded-full">
              🌿 Fresh · Healthy · Delicious
            </Badge>
            <h1 className="font-display text-5xl md:text-6xl font-extrabold text-foreground leading-[1.05] mb-2">
              Koras Cafe
            </h1>
            <p className="text-xl md:text-2xl font-semibold text-primary mb-5 font-display">
              The Healthy Momos Wala
            </p>
            <p className="text-base text-muted-foreground max-w-md mb-8 leading-relaxed">
              Delhi's most loved momos joint — made fresh, served hot.
              Experience healthy dumplings with bold flavours.
            </p>

            {/* Glassmorphism stats card */}
            <div className="glass rounded-2xl p-4 mb-8 max-w-sm border border-border/40 shadow-elevated">
              <div className="flex items-center gap-5">
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-1 mb-0.5">
                    <Star size={15} className="fill-accent text-accent" />
                    <span className="font-extrabold text-foreground text-lg leading-none">
                      4.1
                    </span>
                  </div>
                  <span className="text-[10px] text-muted-foreground font-medium">
                    Rating
                  </span>
                </div>
                <div className="w-px h-8 bg-border" />
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-1 mb-0.5">
                    <Users size={13} className="text-primary" />
                    <span className="font-extrabold text-foreground text-lg leading-none">
                      500+
                    </span>
                  </div>
                  <span className="text-[10px] text-muted-foreground font-medium">
                    Happy Customers
                  </span>
                </div>
                <div className="w-px h-8 bg-border" />
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-1 mb-0.5">
                    <Truck size={13} className="text-primary" />
                    <span className="font-extrabold text-foreground text-sm leading-none">
                      Free
                    </span>
                  </div>
                  <span className="text-[10px] text-muted-foreground font-medium">
                    Delhi Delivery
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                data-ocid="hero.order_now_button"
                onClick={() => void navigate({ to: "/menu" })}
                className="h-12 px-8 text-base font-bold rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-elevated transition-smooth hover:scale-105 active:scale-95"
              >
                Order Now
                <ChevronRight size={18} className="ml-1" />
              </Button>
              <Button
                variant="outline"
                data-ocid="hero.browse_menu_button"
                onClick={scrollToMenu}
                className="h-12 px-8 text-base font-semibold rounded-2xl border-2 border-primary/30 text-primary hover:bg-secondary hover:border-primary/60 transition-smooth"
              >
                Browse Menu
              </Button>
            </div>
          </div>

          {/* Right — hero image */}
          <div
            className={`relative transition-all duration-700 delay-200 ${heroReveal.visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-elevated border border-border/20">
              <img
                src="/assets/generated/hero-momos-banner.dim_1200x600.jpg"
                alt="Koras Cafe — Fresh Momos"
                className="w-full h-72 lg:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
            </div>
            {/* Floating badges */}
            <div className="absolute -bottom-4 -left-4 glass rounded-2xl px-4 py-3 shadow-elevated border border-border/30">
              <div className="flex items-center gap-2">
                <Clock size={15} className="text-primary" />
                <span className="text-sm font-semibold text-foreground">
                  Open 11am – 11pm
                </span>
              </div>
            </div>
            <div className="absolute -top-3 -right-3 glass rounded-2xl px-4 py-2.5 shadow-elevated border border-border/30">
              <div className="flex items-center gap-1.5">
                <span className="text-lg">🥟</span>
                <span className="text-sm font-bold text-foreground">
                  50+ Items
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Category chips ───────────────────────────────────────────────── */}
      <section
        id="menu-section"
        data-ocid="categories.section"
        className="bg-card border-b border-border sticky top-16 z-20 shadow-subtle"
      >
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex gap-2 overflow-x-auto pb-0.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                data-ocid={`categories.tab.${cat.toLowerCase()}`}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-smooth flex-shrink-0 ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground shadow-subtle"
                    : "bg-background border border-border text-muted-foreground hover:border-primary/40 hover:text-primary"
                }`}
              >
                <span>{categoryIcons[cat]}</span>
                <span>{cat}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Best Sellers ─────────────────────────────────────────────────── */}
      <section data-ocid="bestsellers.section" className="py-14 bg-background">
        <div
          ref={bestSellersReveal.ref}
          className={`max-w-6xl mx-auto px-4 transition-all duration-700 ${bestSellersReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2.5">
              <span className="text-3xl">🔥</span>
              <div>
                <h2 className="font-display text-2xl md:text-3xl font-extrabold text-foreground">
                  Our Best Sellers
                </h2>
                <p className="text-sm text-muted-foreground">
                  Most ordered items loved by our customers
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              data-ocid="bestsellers.view_all_button"
              onClick={() => void navigate({ to: "/menu" })}
              className="text-primary font-semibold text-sm hover:bg-secondary transition-smooth hidden sm:flex items-center gap-1"
            >
              View All <ChevronRight size={16} />
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
            {featuredBestSellers.map((item, i) => (
              <BestSellerCard key={item.id} item={item} index={i + 1} />
            ))}
          </div>

          <div className="mt-4 flex sm:hidden justify-center">
            <Button
              variant="outline"
              data-ocid="bestsellers.view_all_mobile_button"
              onClick={() => void navigate({ to: "/menu" })}
              className="border-primary/30 text-primary font-semibold hover:bg-secondary"
            >
              View Full Menu <ChevronRight size={16} className="ml-1" />
            </Button>
          </div>
        </div>
      </section>

      {/* ── Menu preview ─────────────────────────────────────────────────── */}
      <section
        data-ocid="menu.section"
        className="py-10"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.96 0.02 22) 0%, oklch(0.9975 0.005 0) 100%)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp size={22} className="text-primary" />
            <h2 className="font-display text-xl md:text-2xl font-bold text-foreground">
              {activeCategory === "All" ? "All Menu Items" : activeCategory}
            </h2>
            <Badge className="bg-secondary text-primary border border-primary/20 text-xs font-bold">
              {activeCategory === "All"
                ? menuData.length
                : menuData.filter((i) => i.category === activeCategory)
                    .length}{" "}
              items
            </Badge>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredItems.map((item, idx) => (
              <MenuItemCard key={item.id} item={item} index={idx + 1} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Button
              data-ocid="menu.see_full_menu_button"
              onClick={() => void navigate({ to: "/menu" })}
              className="h-12 px-8 text-base font-bold rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-elevated transition-smooth hover:scale-105 active:scale-95"
            >
              See Full Menu
              <ChevronRight size={18} className="ml-1" />
            </Button>
          </div>
        </div>
      </section>

      {/* ── Why Koras ────────────────────────────────────────────────────── */}
      <section className="py-12 bg-background border-t border-border">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-foreground">
              Why Koras Cafe? 🌿
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Healthy, fresh, and oh-so-delicious
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: "🥗",
                title: "100% Veg",
                desc: "Pure vegetarian with fresh ingredients",
              },
              {
                icon: "🔥",
                title: "Made Fresh",
                desc: "Every order cooked fresh, not reheated",
              },
              {
                icon: "💚",
                title: "Healthy Choice",
                desc: "Low oil, high nutrition momos",
              },
              {
                icon: "⚡",
                title: "Fast Delivery",
                desc: "Hot food in 30-45 minutes",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="bg-card rounded-2xl p-5 border border-border text-center hover:shadow-subtle hover:-translate-y-0.5 transition-smooth"
              >
                <div className="text-3xl mb-2">{f.icon}</div>
                <h3 className="font-bold text-foreground text-sm">{f.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Reviews ──────────────────────────────────────────────────────── */}
      <section
        data-ocid="reviews.section"
        className="py-14"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.96 0.02 22) 0%, oklch(0.9975 0.005 0) 100%)",
        }}
      >
        <div
          ref={reviewsReveal.ref}
          className={`max-w-6xl mx-auto px-4 transition-all duration-700 ${reviewsReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="grid lg:grid-cols-3 gap-10 items-start">
            {/* Aggregate rating */}
            <div className="lg:col-span-1">
              <h2 className="font-display text-2xl md:text-3xl font-extrabold text-foreground mb-2">
                Customer Reviews
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                What our happy customers say
              </p>

              <div className="bg-card rounded-2xl border border-border p-6 shadow-subtle">
                <div className="flex items-end gap-3 mb-4">
                  <span className="font-display text-5xl font-extrabold text-foreground leading-none">
                    4.1
                  </span>
                  <div className="mb-1">
                    <StarRow rating={4} />
                    <p className="text-xs text-muted-foreground mt-1">
                      Based on 500+ orders
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  {ratingBreakdown.map(({ stars, pct }) => (
                    <div
                      key={stars}
                      className="flex items-center gap-2 text-xs"
                    >
                      <span className="w-3 text-muted-foreground text-right font-medium">
                        {stars}
                      </span>
                      <Star
                        size={11}
                        className="fill-accent text-accent flex-shrink-0"
                      />
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-7 text-muted-foreground font-medium text-right">
                        {pct}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Review cards */}
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
              {reviews.map((review, i) => (
                <ReviewCard key={review.id} review={review} index={i + 1} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Location ─────────────────────────────────────────────────────── */}
      <section
        data-ocid="location.section"
        className="py-14 bg-background border-t border-border"
      >
        <div
          ref={locationReveal.ref}
          className={`max-w-6xl mx-auto px-4 transition-all duration-700 ${locationReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Info */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MapPin size={22} className="text-primary" />
                <h2 className="font-display text-2xl md:text-3xl font-extrabold text-foreground">
                  Find Us
                </h2>
              </div>
              <p className="text-sm text-muted-foreground mb-6">
                Visit us in Delhi or order online
              </p>

              <div className="bg-card rounded-2xl border border-border p-6 shadow-subtle space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin size={17} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      Koras Cafe – The Healthy Momos Wala
                    </p>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      Shop No. 12, Lajpat Nagar Market
                      <br />
                      New Delhi – 110024, India
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone size={17} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Call us</p>
                    <a
                      href="tel:+919876543210"
                      className="font-semibold text-foreground text-sm hover:text-primary transition-smooth"
                    >
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock size={17} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Opening hours
                    </p>
                    <p className="font-semibold text-foreground text-sm">
                      Mon – Sun: 11:00 AM – 11:00 PM
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-border flex flex-wrap gap-2">
                  <Badge className="bg-green-50 text-green-700 border border-green-200 text-xs font-semibold rounded-full">
                    ✅ Open Now
                  </Badge>
                  <Badge className="bg-secondary text-primary border border-primary/20 text-xs font-semibold rounded-full">
                    🛵 Free Delivery in Delhi
                  </Badge>
                  <Badge className="bg-accent/20 text-foreground border border-accent/40 text-xs font-semibold rounded-full">
                    🎟️ Use: FLAT50
                  </Badge>
                </div>
              </div>
            </div>

            {/* Map embed */}
            <div className="rounded-2xl overflow-hidden shadow-elevated border border-border h-80">
              <iframe
                title="Koras Cafe Location – Delhi"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14010.832267049494!2d77.23459!3d28.56989!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3a7f1f6d5c7%3A0x1e0b1f2c3a4b5c6d!2sLajpat+Nagar%2C+New+Delhi!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ───────────────────────────────────────────────────── */}
      <section
        data-ocid="cta.section"
        className="py-16 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.67 0.21 33) 0%, oklch(0.72 0.18 45) 50%, oklch(0.84 0.16 64) 100%)",
        }}
      >
        {/* Emoji decoration */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-10 pointer-events-none"
        >
          {(["🥟", "🍔", "🍕", "🥤", "🍜"] as const).map((emoji, i) => (
            <span
              key={emoji}
              className="absolute text-5xl select-none"
              style={{
                top: `${[15, 60, 20, 70, 40][i]}%`,
                left: `${[5, 15, 80, 88, 50][i]}%`,
                transform: `rotate(${[15, -20, 25, -15, 10][i]}deg)`,
              }}
            >
              {emoji}
            </span>
          ))}
        </div>

        <div
          ref={ctaReveal.ref}
          className={`max-w-2xl mx-auto px-4 text-center transition-all duration-700 relative z-10 ${ctaReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <span className="text-5xl block mb-4">🥟</span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary-foreground mb-3">
            Ready to Order?
          </h2>
          <p className="text-base text-primary-foreground/80 mb-8 max-w-md mx-auto">
            Fresh momos, crispy burgers & more — delivered hot to your door. Use
            code <strong className="text-primary-foreground">FLAT50</strong> for
            ₹50 off your first order!
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={`https://wa.me/919876543210?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="cta.whatsapp_button"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl font-bold text-base bg-[#25D366] hover:bg-[#20b858] text-white shadow-elevated transition-smooth hover:scale-105 active:scale-95"
            >
              <SiWhatsapp size={20} />
              Order on WhatsApp
            </a>
            <Button
              data-ocid="cta.browse_menu_button"
              onClick={() => void navigate({ to: "/menu" })}
              className="px-8 py-3.5 text-base font-bold rounded-2xl bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground border-2 border-primary-foreground/40 backdrop-blur-sm transition-smooth hover:scale-105 active:scale-95"
            >
              <ShoppingBag size={18} className="mr-2" />
              Browse Full Menu
            </Button>
          </div>

          {itemCount > 0 && (
            <button
              type="button"
              data-ocid="cta.view_cart_button"
              onClick={() => void navigate({ to: "/cart" })}
              className="mt-4 text-primary-foreground/80 text-sm underline underline-offset-2 hover:text-primary-foreground transition-smooth"
            >
              You have {itemCount} item{itemCount > 1 ? "s" : ""} in your cart →
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
