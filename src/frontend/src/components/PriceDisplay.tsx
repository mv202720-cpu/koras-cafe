import type { PriceVariant } from "../types";

interface PriceDisplayProps {
  priceVariant: PriceVariant;
  size?: "sm" | "md" | "lg";
  showVariants?: boolean;
}

export function PriceDisplay({
  priceVariant,
  size = "md",
  showVariants = true,
}: PriceDisplayProps) {
  const textSize =
    size === "sm" ? "text-xs" : size === "lg" ? "text-lg" : "text-sm";
  const priceSize =
    size === "sm" ? "text-sm" : size === "lg" ? "text-xl" : "text-base";

  if (priceVariant.kind === "single") {
    return (
      <span className={`font-bold text-primary ${priceSize}`}>
        ₹{priceVariant.price}
      </span>
    );
  }

  if (priceVariant.kind === "halfFull") {
    if (!showVariants) {
      return (
        <span className={`font-bold text-primary ${priceSize}`}>
          ₹{priceVariant.half}
        </span>
      );
    }
    return (
      <div className={`flex items-center gap-2 ${textSize}`}>
        <span className="text-muted-foreground font-medium">Half</span>
        <span className={`font-bold text-primary ${priceSize}`}>
          ₹{priceVariant.half}
        </span>
        <span className="text-muted-foreground">|</span>
        <span className="text-muted-foreground font-medium">Full</span>
        <span className={`font-bold text-primary ${priceSize}`}>
          ₹{priceVariant.full}
        </span>
      </div>
    );
  }

  if (!showVariants) {
    return (
      <span className={`font-bold text-primary ${priceSize}`}>
        ₹{priceVariant.small}
      </span>
    );
  }
  return (
    <div className={`flex items-center gap-2 ${textSize}`}>
      <span className="text-muted-foreground font-medium">Sm</span>
      <span className={`font-bold text-primary ${priceSize}`}>
        ₹{priceVariant.small}
      </span>
      <span className="text-muted-foreground">|</span>
      <span className="text-muted-foreground font-medium">Lg</span>
      <span className={`font-bold text-primary ${priceSize}`}>
        ₹{priceVariant.large}
      </span>
    </div>
  );
}
