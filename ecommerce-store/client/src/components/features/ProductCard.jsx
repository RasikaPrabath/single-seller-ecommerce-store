import { Link, useNavigate } from "react-router-dom";
import { Star, ShoppingCart, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "../../hooks/useCart";
import { useAuth } from "../../hooks/useAuth";

export const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart, error } = useCart();
  const { user } = useAuth();
  const [lastError, setLastError] = useState(null);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  useEffect(() => {
    if (error) {
      setLastError(error);
      const timer = setTimeout(() => setLastError(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleAddToCart = (e) => {
    e.preventDefault();
    
    console.log('🛒 Add to cart clicked')
    console.log('👤 User state:', user)
    console.log('Product ID:', product._id)
    
    if (!user?._id) {
      console.warn('⚠️ Not authenticated, redirecting to login')
      setShowLoginPrompt(true);
      setTimeout(() => setShowLoginPrompt(false), 3000);
      navigate('/login');
      return;
    }
    
    console.log('✅ User authenticated, adding to cart')
    addToCart(product, 1);
  };

  return (
    <Link to={`/products/${product.slug}`}>
      <div className="group cursor-pointer">
        {/* Image */}
        <div className="bg-gray-200 rounded-lg overflow-hidden mb-3 h-48 relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {(lastError || showLoginPrompt) && (
            <div className={`absolute top-0 left-0 right-0 px-2 py-1 text-xs text-center font-medium ${
              showLoginPrompt 
                ? 'bg-blue-500 text-white' 
                : 'bg-red-500 text-white'
            }`}>
              {showLoginPrompt ? (
                <span 
                  className="cursor-pointer hover:underline"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/login');
                  }}
                >
                  Please log in to add to cart
                </span>
              ) : lastError}
            </div>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleAddToCart(e);
            }}
            className="absolute bottom-0 left-0 right-0 bg-gray-900 text-white py-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2 hover:bg-gray-800"
          >
            <ShoppingCart size={18} /> Add to cart
          </button>
        </div>

        {/* Info */}
        <div>
          <p className="text-sm text-gray-600 mb-1">{product.category}</p>
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={i < Math.round(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                />
              ))}
            </div>
            <span className="text-xs text-gray-600">({product.reviews || 0})</span>
          </div>

          {/* Price */}
          <div className="flex items-end gap-2">
            <p className="text-lg font-bold text-gray-900">${product.price}</p>
            {product.originalPrice && (
              <p className="text-sm text-gray-500 line-through">${product.originalPrice}</p>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};
