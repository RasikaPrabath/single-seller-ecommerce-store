import { Link } from "react-router-dom";
import { ArrowRight, Truck, Shield, RefreshCw, ShoppingBag } from "lucide-react";
import { ProductCard } from "../../components/features/ProductCard";
import { ProductCardSkeleton } from "../../components/ui/Skeleton";
import { useProducts } from "../../hooks/useProducts";
import { motion } from "framer-motion";

const perks = [
  { icon: Truck,      title: "Free shipping",  desc: "On orders over $50" },
  { icon: Shield,     title: "Secure payments", desc: "256-bit SSL encryption" },
  { icon: RefreshCw,  title: "Easy returns",   desc: "30-day return policy" },
];

export const HomePage = () => {
  const { data: featuredData, isLoading: featuredLoading } = useProducts({ featured: true, limit: 8 });
  const { data: latestData, isLoading: latestLoading } = useProducts({ sort: "createdAt", order: "desc", limit: 8 });

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <p className="text-brand-400 text-sm font-medium uppercase tracking-widest mb-4">New season arrival</p>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Crafted for the bold & the refined.
            </h1>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Discover our curated collection of premium products, designed with intention and built to last.
            </p>
            <div className="flex items-center gap-4 flex-wrap">
              <Link to="/products" className="btn-primary px-8 py-3 text-base">
                Shop now <ArrowRight size={18} />
              </Link>
              <Link to="/products?featured=true" className="btn-outline px-8 py-3 text-base bg-transparent text-white border-white/20 hover:bg-white/10">
                Explore featured
              </Link>
              <Link to="/cart" className="btn-outline px-8 py-3 text-base bg-transparent text-white border-white/20 hover:bg-white/10">
                View cart <ShoppingBag size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Perks */}
      <section className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {perks.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className="text-gray-700" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{title}</p>
                  <p className="text-xs text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-sm text-gray-500 mb-1">Just added</p>
            <h2 className="text-2xl font-bold text-gray-900">Latest products</h2>
          </div>
          <Link to="/products" className="text-sm font-medium text-gray-900 hover:text-brand-600 flex items-center gap-1">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {latestLoading
            ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : latestData?.products?.map((p) => <ProductCard key={p._id} product={p} />)
          }
        </div>
      </section>

      {/* Featured products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-sm text-gray-500 mb-1">Handpicked for you</p>
            <h2 className="text-2xl font-bold text-gray-900">Featured products</h2>
          </div>
          <Link to="/products" className="text-sm font-medium text-gray-900 hover:text-brand-600 flex items-center gap-1">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {featuredLoading
            ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : featuredData?.products?.map((p) => <ProductCard key={p._id} product={p} />)
          }
        </div>
      </section>
    </div>
  );
};
