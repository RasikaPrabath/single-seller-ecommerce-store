import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "../../components/features/ProductCard";
import { ProductCardSkeleton } from "../../components/ui/Skeleton";
import { EmptyState } from "../../components/ui/EmptyState";
import { useProducts } from "../../hooks/useProducts";
import { Button } from "../../components/ui/Button";

const CATEGORIES = ["All", "Clothing", "Accessories", "Footwear", "Electronics"];
const SORT_OPTIONS = [
  { label: "Newest", value: "createdAt:desc" },
  { label: "Price: low to high", value: "price:asc" },
  { label: "Price: high to low", value: "price:desc" },
  { label: "Best rated", value: "ratings.average:desc" },
];

export const ProductListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const category = searchParams.get("category") || "";
  const sort     = searchParams.get("sort") || "createdAt:desc";
  const page     = Number(searchParams.get("page") || 1);
  const search   = searchParams.get("search") || "";

  const [sortField, sortOrder] = sort.split(":");
  const { data, isLoading } = useProducts({ category, sort: sortField, order: sortOrder, page, search, limit: 12 });

  const setParam = (key, val) => {
    const next = new URLSearchParams(searchParams);
    if (val) next.set(key, val); else next.delete(key);
    if (key !== "page") next.delete("page");
    setSearchParams(next);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {category ? category : "All products"}
          </h1>
          <p className="text-sm text-gray-500 mt-1">{data?.total || 0} products</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={sort}
            onChange={(e) => setParam("sort", e.target.value)}
            className="input-field w-auto text-sm"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
            <SlidersHorizontal size={16} /> Filters
          </Button>
        </div>
      </div>

      {/* Category pills */}
      <div className="flex gap-2 flex-wrap mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setParam("category", cat === "All" ? "" : cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              (cat === "All" && !category) || cat === category
                ? "bg-gray-900 text-white"
                : "bg-white border border-gray-200 text-gray-700 hover:border-gray-400"
            }`}
          >
            {cat}
          </button>
        ))}
        {search && (
          <button
            onClick={() => setParam("search", "")}
            className="flex items-center gap-1 px-4 py-1.5 rounded-full text-sm bg-brand-50 text-brand-700 border border-brand-200"
          >
            "{search}" <X size={14} />
          </button>
        )}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {isLoading
          ? Array.from({ length: 12 }).map((_, i) => <ProductCardSkeleton key={i} />)
          : data?.products?.length === 0
          ? <div className="col-span-4"><EmptyState title="No products found" description="Try adjusting your filters or search." /></div>
          : data?.products?.map((p) => <ProductCard key={p._id} product={p} />)
        }
      </div>

      {/* Pagination */}
      {data && data.pages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-12">
          {Array.from({ length: data.pages || 1 }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setParam("page", p)}
              className={`h-9 w-9 rounded-lg text-sm font-medium transition-all ${
                p === page ? "bg-gray-900 text-white" : "border border-gray-200 text-gray-700 hover:border-gray-400"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
