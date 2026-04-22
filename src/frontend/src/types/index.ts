export type PriceVariant =
  | { kind: "halfFull"; half: number; full: number }
  | { kind: "twoSizes"; small: number; large: number }
  | { kind: "single"; price: number };

export interface MenuItem {
  id: number;
  name: string;
  category: string;
  priceVariant: PriceVariant;
  description: string;
  isVeg: boolean;
  isBestSeller: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  size: "half" | "full" | "small" | "large" | "single";
  quantity: number;
}

export interface Order {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  totalAmount: number;
  paymentMethod: string;
  couponCode?: string;
  status: string;
  createdAt: number;
  estimatedDelivery?: string;
}

export interface Coupon {
  code: string;
  discount: number;
  description: string;
}

export type Category =
  | "All"
  | "Momos"
  | "Burger"
  | "Pizza"
  | "Shakes"
  | "Others";

export const CATEGORIES: Category[] = [
  "All",
  "Momos",
  "Burger",
  "Pizza",
  "Shakes",
  "Others",
];

export function cartItemPrice(item: CartItem): number {
  const { priceVariant } = item.menuItem;
  if (priceVariant.kind === "halfFull") {
    return item.size === "half" ? priceVariant.half : priceVariant.full;
  }
  if (priceVariant.kind === "twoSizes") {
    return item.size === "small" ? priceVariant.small : priceVariant.large;
  }
  return priceVariant.price;
}

export function sizeLabel(size: CartItem["size"]): string {
  const map: Record<CartItem["size"], string> = {
    half: "Half",
    full: "Full",
    small: "Small",
    large: "Large",
    single: "",
  };
  return map[size];
}
