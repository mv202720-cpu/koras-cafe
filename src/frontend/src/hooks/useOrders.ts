import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { CartItem, Order } from "../types";
import { cartItemPrice } from "../types";

export function useGetOrder(orderId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Order | null>({
    queryKey: ["order", orderId],
    queryFn: async () => {
      if (!actor || !orderId) return null;
      const result = await actor.getOrder(orderId);
      if (!result) return null;
      return {
        orderId: result.orderId,
        customerName: result.customerName,
        phone: result.phone,
        address: result.address,
        items: [],
        subtotal: Number(result.subtotal),
        discount: Number(result.discount),
        totalAmount: Number(result.totalAmount),
        paymentMethod: result.paymentMethod,
        couponCode: result.couponCode,
        status: result.status,
        createdAt: Number(result.createdAt),
      };
    },
    enabled: !!actor && !isFetching && !!orderId,
    refetchInterval: 10000,
  });
}

export function usePlaceOrder() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      customerName,
      phone,
      address,
      items,
      paymentMethod,
      couponCode,
    }: {
      customerName: string;
      phone: string;
      address: string;
      items: CartItem[];
      paymentMethod: string;
      couponCode: string | null;
    }) => {
      if (!actor) throw new Error("Not connected");
      const itemInputs = items.map((item) => ({
        itemId: BigInt(item.menuItem.id),
        itemName: item.menuItem.name,
        size: item.size,
        quantity: BigInt(item.quantity),
        unitPrice: BigInt(cartItemPrice(item)),
      }));
      const result = await actor.placeOrder(
        customerName,
        phone,
        address,
        itemInputs,
        paymentMethod,
        couponCode,
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["order"] });
    },
  });
}

export function useValidateCoupon() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (code: string) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.validateCoupon(code);
      if (result.__kind__ === "err") throw new Error(result.err);
      return {
        discount: Number(result.ok.discount),
        description: result.ok.description,
      };
    },
  });
}
