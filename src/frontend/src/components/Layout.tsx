import { Toaster } from "@/components/ui/sonner";
import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import { CartDrawer } from "./CartDrawer";
import { Header } from "./Header";
import { WhatsAppButton } from "./WhatsAppButton";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pb-20 lg:pb-0">{children}</main>
      <footer className="bg-card border-t border-border">
        {/* Full footer — visible on all screen sizes */}
        <div className="max-w-6xl mx-auto px-4 py-6 lg:py-8">
          <div className="hidden lg:grid grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center text-white font-bold text-sm">
                  K
                </div>
                <div>
                  <span className="font-bold text-primary text-lg font-display block leading-none">
                    Koras Cafe
                  </span>
                  <span className="text-xs text-muted-foreground">
                    The Healthy Momos Wala
                  </span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground max-w-xs">
                Fresh, healthy, and delicious momos made with love. Serving
                Delhi's best momos since 2020.
              </p>
              <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <span>📍</span>
                <span>Delhi, India</span>
              </div>
              <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <span>⏰</span>
                <span>Open daily 11am – 11pm</span>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-3 text-sm">
                Quick Links
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="/" className="hover:text-primary transition-smooth">
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="/menu"
                    className="hover:text-primary transition-smooth"
                  >
                    Full Menu
                  </a>
                </li>
                <li>
                  <a
                    href="/cart"
                    className="hover:text-primary transition-smooth"
                  >
                    Cart
                  </a>
                </li>
                <li>
                  <a
                    href="/auth"
                    className="hover:text-primary transition-smooth"
                  >
                    My Account
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-3 text-sm">
                Contact
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>📞 +91 98765 43210</li>
                <li>📧 koras@cafe.in</li>
                <li className="pt-1">
                  <span className="font-medium text-foreground text-xs">
                    Use Coupon:
                  </span>
                  <span className="ml-1 font-bold text-primary text-xs bg-secondary px-2 py-0.5 rounded-full">
                    FLAT50
                  </span>
                </li>
              </ul>
            </div>
          </div>
          {/* Attribution row — visible on all screen sizes */}
          <div className="pt-4 mt-4 lg:mt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Koras Cafe. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground">
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
      <BottomNav />
      <WhatsAppButton />
      <CartDrawer />
      <Toaster richColors position="top-right" />
    </div>
  );
}
