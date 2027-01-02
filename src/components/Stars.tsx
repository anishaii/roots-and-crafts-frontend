import { Star } from "lucide-react";

// 4.5 -> four full stars and a half one
export default function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className="flex gap-0.5 text-primary">
      {[0, 1, 2, 3, 4].map((index) => {
        const filled = Math.min(1, Math.max(0, rating - index));
        return (
          <span key={index} aria-hidden className="relative size-4">
            <Star className="size-4" strokeWidth={1.5} />
            <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${filled * 100}%` }}>
              <Star className="size-4 max-w-none fill-current" strokeWidth={1.5} />
            </span>
          </span>
        );
      })}
    </span>
  );
}
