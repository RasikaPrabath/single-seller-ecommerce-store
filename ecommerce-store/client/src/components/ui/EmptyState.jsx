import { ShoppingBag } from "lucide-react";

export const EmptyState = ({ title = "No items found", description = "" }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <ShoppingBag size={48} className="text-gray-400 mb-4" />
      <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
      {description && <p className="text-gray-600">{description}</p>}
    </div>
  );
};
