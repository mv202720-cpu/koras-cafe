import type { backendInterface, MenuItemPublic, OrderPublic, OrderResult } from "../backend.d.ts";

const sampleMenuItems: MenuItemPublic[] = [
  {
    id: BigInt(1),
    name: "Veg Steam Momos",
    description: "Soft steamed momos stuffed with fresh vegetables",
    category: "Momos",
    isVeg: true,
    price: { __kind__: "halfFull", halfFull: { half: BigInt(45), full: BigInt(60) } },
    isBestSeller: true,
  },
  {
    id: BigInt(2),
    name: "Paneer Afghani Momos",
    description: "Creamy Afghani sauce with paneer stuffed momos",
    category: "Momos",
    isVeg: true,
    price: { __kind__: "halfFull", halfFull: { half: BigInt(140), full: BigInt(180) } },
    isBestSeller: true,
  },
  {
    id: BigInt(3),
    name: "Veg Kurkure Momos",
    description: "Crispy fried momos with a crunchy coating",
    category: "Momos",
    isVeg: true,
    price: { __kind__: "halfFull", halfFull: { half: BigInt(70), full: BigInt(90) } },
    isBestSeller: false,
  },
  {
    id: BigInt(4),
    name: "Koras Special Burger",
    description: "Our signature burger with special sauce",
    category: "Burger",
    isVeg: true,
    price: { __kind__: "single", single: BigInt(90) },
    isBestSeller: true,
  },
  {
    id: BigInt(5),
    name: "Paneer Pizza",
    description: "Classic paneer topping on our signature pizza base",
    category: "Pizza",
    isVeg: true,
    price: { __kind__: "twoSizes", twoSizes: { small: BigInt(150), large: BigInt(210) } },
    isBestSeller: false,
  },
  {
    id: BigInt(6),
    name: "Oreo Shake",
    description: "Creamy Oreo milkshake",
    category: "Shakes",
    isVeg: true,
    price: { __kind__: "single", single: BigInt(100) },
    isBestSeller: false,
  },
  {
    id: BigInt(7),
    name: "French Fries",
    description: "Crispy golden fries",
    category: "Others",
    isVeg: true,
    price: { __kind__: "twoSizes", twoSizes: { small: BigInt(60), large: BigInt(90) } },
    isBestSeller: false,
  },
  {
    id: BigInt(8),
    name: "White Sauce Pasta",
    description: "Creamy white sauce pasta with veggies",
    category: "Others",
    isVeg: true,
    price: { __kind__: "halfFull", halfFull: { half: BigInt(110), full: BigInt(150) } },
    isBestSeller: false,
  },
];

export const mockBackend: backendInterface = {
  getMenuItems: async () => sampleMenuItems,
  getMenuItemsByCategory: async (category: string) =>
    sampleMenuItems.filter((item) => item.category === category),
  placeOrder: async (
    customerName,
    phone,
    address,
    itemInputs,
    paymentMethod,
    couponCode
  ): Promise<OrderResult> => ({
    __kind__: "ok",
    ok: {
      orderId: "ORD-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
      totalAmount: itemInputs.reduce((sum, i) => sum + i.unitPrice * i.quantity, BigInt(0)),
      estimatedDelivery: "30-40 minutes",
    },
  }),
  validateCoupon: async (code: string) => {
    if (code === "FLAT50") {
      return {
        __kind__: "ok",
        ok: { description: "Flat ₹50 off on orders above ₹200", discount: BigInt(50) },
      };
    }
    return { __kind__: "err", err: "Invalid coupon code" };
  },
  getOrder: async (orderId: string): Promise<OrderPublic | null> => null,
  getAllOrders: async (): Promise<OrderPublic[]> => [],
};
