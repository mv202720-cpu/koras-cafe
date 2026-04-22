import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type PriceVariantPublic = {
    __kind__: "halfFull";
    halfFull: {
        full: bigint;
        half: bigint;
    };
} | {
    __kind__: "twoSizes";
    twoSizes: {
        large: bigint;
        small: bigint;
    };
} | {
    __kind__: "single";
    single: bigint;
};
export interface OrderItemInput {
    itemId: bigint;
    size: string;
    itemName: string;
    quantity: bigint;
    unitPrice: bigint;
}
export interface MenuItemPublic {
    id: bigint;
    name: string;
    description: string;
    category: string;
    isVeg: boolean;
    price: PriceVariantPublic;
    isBestSeller: boolean;
}
export type OrderResult = {
    __kind__: "ok";
    ok: {
        estimatedDelivery: string;
        orderId: string;
        totalAmount: bigint;
    };
} | {
    __kind__: "err";
    err: string;
};
export interface OrderPublic {
    customerName: string;
    status: string;
    couponCode?: string;
    paymentMethod: string;
    createdAt: bigint;
    orderId: string;
    totalAmount: bigint;
    address: string;
    discount: bigint;
    phone: string;
    items: Array<OrderItemInput>;
    subtotal: bigint;
}
export interface backendInterface {
    getAllOrders(): Promise<Array<OrderPublic>>;
    getMenuItems(): Promise<Array<MenuItemPublic>>;
    getMenuItemsByCategory(category: string): Promise<Array<MenuItemPublic>>;
    getOrder(orderId: string): Promise<OrderPublic | null>;
    placeOrder(customerName: string, phone: string, address: string, itemInputs: Array<OrderItemInput>, paymentMethod: string, couponCode: string | null): Promise<OrderResult>;
    validateCoupon(code: string): Promise<{
        __kind__: "ok";
        ok: {
            description: string;
            discount: bigint;
        };
    } | {
        __kind__: "err";
        err: string;
    }>;
}
