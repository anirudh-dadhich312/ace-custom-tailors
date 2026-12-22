interface StarsProps {
  rating: number;
  className?: string;
}

export function Stars({ rating, className }: StarsProps) {
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className={className}>
      {"★".repeat(rating)}
    </span>
  );
}
