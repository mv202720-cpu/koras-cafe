import { Link, useRouterState } from "@tanstack/react-router";
import {
  Home,
  Search,
  ShoppingCart,
  User,
  UtensilsCrossed,
} from "lucide-react";
import { useCartStore } from "../store/cartStore";

const navItems = [
  { icon: Home, label: "Home", to: "/" },
  { icon: UtensilsCrossed, label: "Menu", to: "/menu" },
  { icon: Search, label: "Search", to: "/menu" },
  { icon: ShoppingCart, label: "Cart", to: "/cart" },
  { icon: User, label: "Account", to: "/auth" },
] as const;

export function BottomNav() {
  const { location } = useRouterState();
  const { getItemCount, setDrawerOpen } = useCartStore();
  const itemCount = getItemCount();

  return (
    <nav
      data-ocid="bottom_nav"
      className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-card border-t border-border shadow-elevated"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            location.pathname === item.to ||
            (item.to !== "/" && location.pathname.startsWith(item.to));
          const isCart = item.label === "Cart";

          if (isCart) {
            return (
              <button
                type="button"
                key={item.label}
                data-ocid="bottom_nav.cart_tab"
                onClick={() => setDrawerOpen(true)}
                className="flex-1 flex flex-col items-center justify-center py-2 gap-0.5 relative"
              >
                <span className="relative">
                  <Icon size={22} className="text-primary" strokeWidth={2} />
                  {itemCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-primary-foreground rounded-full text-[9px] font-bold flex items-center justify-center border-2 border-card">
                      {itemCount > 9 ? "9+" : itemCount}
                    </span>
                  )}
                </span>
                <span className="text-[10px] font-semibold text-primary">
                  {item.label}
                </span>
              </button>
            );
          }

          return (
            <Link
              key={item.label}
              to={item.to}
              data-ocid={`bottom_nav.${item.label.toLowerCase()}_tab`}
              className="flex-1 flex flex-col items-center justify-center py-2 gap-0.5"
            >
              <Icon
                size={22}
                className={isActive ? "text-primary" : "text-muted-foreground"}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span
                className={`text-[10px] font-semibold ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
