export const ProductCardSkeleton = () => {
  return (
    <div className="animate-pulse">
      <div className="bg-gray-300 rounded-lg h-48 mb-3"></div>
      <div className="h-4 bg-gray-300 rounded mb-3"></div>
      <div className="h-4 bg-gray-300 rounded w-3/4 mb-3"></div>
      <div className="flex gap-1 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-3 w-3 bg-gray-300 rounded-full"></div>
        ))}
      </div>
      <div className="h-5 bg-gray-300 rounded w-1/3"></div>
    </div>
  );
};
