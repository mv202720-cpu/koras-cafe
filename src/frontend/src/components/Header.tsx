import { Badge } from "@/components/ui/badge";
import { Link, useNavigate } from "@tanstack/react-router";
import { MapPin, Search, ShoppingCart, User } from "lucide-react";
import { useAuthStore } from "../store/authStore";
import { useCartStore } from "../store/cartStore";

export function Header() {
  const navigate = useNavigate();
  const { getItemCount, setDrawerOpen } = useCartStore();
  const { isLoggedIn, user } = useAuthStore();
  const itemCount = getItemCount();

  return (
    <header className="sticky top-0 z-40 bg-card border-b border-border shadow-subtle">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link
          to="/"
          data-ocid="header.logo_link"
          className="flex items-center gap-2 shrink-0"
        >
          <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center text-white font-bold text-sm shadow-subtle">
            K
          </div>
          <div className="hidden sm:block">
            <span className="font-bold text-primary text-base leading-none block font-display">
              Koras Cafe
            </span>
            <span className="text-[10px] text-muted-foreground leading-none">
              The Healthy Momos Wala
            </span>
          </div>
        </Link>

        {/* Location */}
        <button
          type="button"
          data-ocid="header.location_button"
          className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-secondary hover:bg-secondary/70 transition-smooth"
        >
          <MapPin size={13} className="text-primary shrink-0" />
          <span className="text-xs font-semibold text-foreground">
            Delhi, India
          </span>
        </button>

        {/* Right actions */}
        <div className="flex items-center gap-1 ml-auto">
          <button
            type="button"
            data-ocid="header.search_button"
            onClick={() => void navigate({ to: "/menu" })}
            aria-label="Search"
            className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-muted transition-smooth"
          >
            <Search size={18} className="text-muted-foreground" />
          </button>

          <button
            type="button"
            data-ocid="header.cart_button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Cart"
            className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-muted transition-smooth relative"
          >
            <ShoppingCart size={18} className="text-foreground" />
            {itemCount > 0 && (
              <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-[10px] bg-primary text-primary-foreground rounded-full border-2 border-card">
                {itemCount > 9 ? "9+" : itemCount}
              </Badge>
            )}
          </button>

          <button
            type="button"
            data-ocid="header.account_button"
            onClick={() => void navigate({ to: "/auth" })}
            aria-label="Account"
            className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-muted transition-smooth"
          >
            {isLoggedIn && user ? (
              <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground">
                {user.name.charAt(0).toUpperCase()}
              </div>
            ) : (
              <User size={18} className="text-muted-foreground" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
