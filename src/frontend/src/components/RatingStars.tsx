import { Star } from "lucide-react";

interface RatingStarsProps {
  rating: number;
  maxRating?: number;
  size?: number;
  showValue?: boolean;
}

export function RatingStars({
  rating,
  maxRating = 5,
  size = 14,
  showValue = true,
}: RatingStarsProps) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {Array.from({ length: maxRating }, (_, i) => i).map((i) => {
          const filled = i < Math.floor(rating);
          const partial = !filled && i < rating;
          return (
            <Star
              key={`star-${i}`}
              size={size}
              className={
                filled || partial
                  ? "text-accent fill-accent"
                  : "text-muted-foreground"
              }
              style={
                partial
                  ? { clipPath: `inset(0 ${(1 - (rating % 1)) * 100}% 0 0)` }
                  : undefined
              }
            />
          );
        })}
      </div>
      {showValue && (
        <span className="text-sm font-semibold text-foreground">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
