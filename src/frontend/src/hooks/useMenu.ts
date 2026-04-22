import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { PriceVariantPublic } from "../backend.d";
import type { MenuItem, PriceVariant } from "../types";

function mapPrice(price: PriceVariantPublic): PriceVariant {
  if (price.__kind__ === "halfFull") {
    return {
      kind: "halfFull",
      half: Number(price.halfFull.half),
      full: Number(price.halfFull.full),
    };
  }
  if (price.__kind__ === "twoSizes") {
    return {
      kind: "twoSizes",
      small: Number(price.twoSizes.small),
      large: Number(price.twoSizes.large),
    };
  }
  return { kind: "single", price: Number(price.single) };
}

export function useMenuItems() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MenuItem[]>({
    queryKey: ["menuItems"],
    queryFn: async () => {
      if (!actor) return [];
      const items = await actor.getMenuItems();
      return items.map((item) => ({
        id: Number(item.id),
        name: item.name,
        category: item.category,
        priceVariant: mapPrice(item.price),
        description: item.description,
        isVeg: item.isVeg,
        isBestSeller: item.isBestSeller,
      }));
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useMenuByCategory(category: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MenuItem[]>({
    queryKey: ["menuItems", category],
    queryFn: async () => {
      if (!actor) return [];
      const items =
        category === "All"
          ? await actor.getMenuItems()
          : await actor.getMenuItemsByCategory(category);
      return items.map((item) => ({
        id: Number(item.id),
        name: item.name,
        category: item.category,
        priceVariant: mapPrice(item.price),
        description: item.description,
        isVeg: item.isVeg,
        isBestSeller: item.isBestSeller,
      }));
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}
